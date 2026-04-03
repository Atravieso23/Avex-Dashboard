import { useState, useMemo, useEffect } from 'react'
import { parseXLSX, buildRows, findV, parseVal } from '../utils/parsers'
import { SHEET_URL, PROXIES } from '../config'

// ── Hook: load + parse sheet data ────────────────────────
export function useSheetData() {
  const [rawData, setRawData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState(null)

  const processBuffer = (buf) => {
    const sheets = parseXLSX(buf)
    const parsed  = buildRows(sheets)
    setRawData(parsed)
    setError(null)
  }

  const loadCloud = async () => {
    setLoading(true)
    setError(null)
    const base = SHEET_URL.split('/edit')[0] + '/export?format=xlsx'
    for (const px of PROXIES) {
      try {
        const r = await fetch(px(base))
        if (r.ok) {
          const buf = await r.arrayBuffer()
          if (buf.byteLength > 1000) {
            processBuffer(buf)
            setLoading(false)
            return
          }
        }
      } catch { /* try next proxy */ }
    }
    setError('No se pudo conectar con Google Sheets.')
    setLoading(false)
  }

  const loadFile = (file) => {
    const fr = new FileReader()
    fr.onload = (ev) => {
      try {
        processBuffer(ev.target.result)
      } catch (err) {
        setError(err.message)
      }
    }
    fr.readAsArrayBuffer(file)
  }

  useEffect(() => { loadCloud() }, [])

  return { rawData, loading, error, loadCloud, loadFile }
}

// ── Hook: compute stats from raw data + filters ──────────
export function useStats(rawData, dateRange, granularity) {
  return useMemo(() => {
    if (!rawData) return null
    const { maxDate, allRows } = rawData
    const cm  = maxDate.getMonth()
    const cy  = maxDate.getFullYear()
    const lm  = cm === 0 ? 11 : cm - 1
    const ly  = cm === 0 ? cy - 1 : cy
    const day = maxDate.getDate()
    const dim = new Date(cy, cm + 1, 0).getDate()

    const sl = dateRange.start ? new Date(dateRange.start) : new Date(0)
    const el = dateRange.end   ? new Date(dateRange.end)   : new Date(8640000000000000)

    // Current month boundaries (always fixed for Summary)
    const smStart = new Date(cy, cm, 1)
    const smEnd   = new Date(cy, cm + 1, 0)

    const timeG = {}, rOps = {}, rBat = {}, pMix = {}

    allRows.forEach((r) => {
      const key =
        granularity === 'monthly'
          ? `${r._date.getFullYear()}-${String(r._date.getMonth() + 1).padStart(2, '0')}`
          : r._date.toISOString().split('T')[0]

      if (!timeG[key]) {
        timeG[key] = {
          label:
            granularity === 'monthly'
              ? r._date.toLocaleDateString('es-AR', { month: 'short', year: '2-digit' })
              : r._date.toLocaleDateString('es-AR', { day: '2-digit', month: 'short' }),
          date: r._date,
          asistencias: 0, baterias: 0,
          directo: 0, indirecto: 0,
          asistenciasrev: 0, bateriasrev: 0,
          directorev: 0, indirectorev: 0,
        }
      }

      if (r._type === 'ops') {
        timeG[key].asistencias++
        timeG[key].asistenciasrev += r._val
        const ch = r._channel.toLowerCase()
        timeG[key][ch]++
        timeG[key][ch + 'rev'] += r._val
        // leaders/pMix always use current month (not dateRange)
        if (r._date >= smStart && r._date <= smEnd) {
          rOps[r._rider] = (rOps[r._rider] || 0) + 1
          const m = r._metodo.toUpperCase().trim()
          pMix[m] = (pMix[m] || 0) + 1
        }
      } else {
        timeG[key].baterias++
        timeG[key].bateriasrev += r._val
        // leaders always use current month (not dateRange)
        if (r._date >= smStart && r._date <= smEnd)
          rBat[r._rider] = (rBat[r._rider] || 0) + 1
      }
    })

    const sv = (arr) => arr.reduce((a, b) => a + b._val, 0)

    const cO = allRows.filter((r) => r._type === 'ops' && r._date.getMonth() === cm && r._date.getFullYear() === cy)
    const cB = allRows.filter((r) => r._type === 'bat' && r._date.getMonth() === cm && r._date.getFullYear() === cy)
    const mO = allRows.filter((r) => r._type === 'ops' && r._date.getMonth() === lm && r._date.getFullYear() === ly && r._date.getDate() <= day)
    const mB = allRows.filter((r) => r._type === 'bat' && r._date.getMonth() === lm && r._date.getFullYear() === ly && r._date.getDate() <= day)
    const lO = allRows.filter((r) => r._type === 'ops' && r._date.getMonth() === lm && r._date.getFullYear() === ly)
    const lB = allRows.filter((r) => r._type === 'bat' && r._date.getMonth() === lm && r._date.getFullYear() === ly)
    const total = cO.length + cB.length

    return {
      summary: {
        vol: [
          { titulo: 'Asistencias', mtd: cO.length, mtdLast: mO.length, proy: Math.round((cO.length / day) * dim), last: lO.length },
          { titulo: 'Baterías',    mtd: cB.length, mtdLast: mB.length, proy: Math.round((cB.length / day) * dim), last: lB.length },
        ],
        rev: [
          { titulo: 'Asistencias', mtd: sv(cO), mtdLast: sv(mO), proy: (sv(cO) / day) * dim, last: sv(lO) },
          { titulo: 'Baterías',    mtd: sv(cB), mtdLast: sv(mB), proy: (sv(cB) / day) * dim, last: sv(lB) },
        ],
        leaders: {
          serv: Object.entries(rOps).sort((a, b) => b[1] - a[1])[0] || ['N/A', 0],
          bat:  Object.entries(rBat).sort((a, b) => b[1] - a[1])[0] || ['N/A', 0],
        },
        pData: Object.entries(pMix)
          .map(([label, value]) => ({ label, value }))
          .sort((a, b) => b.value - a.value),
        avgOps:   (cO.length / day).toFixed(1),
        avgBat:   (cB.length / day).toFixed(1),
        avgTotal: (total / day).toFixed(1),
        totalMonth: total,
      },
      trendData: Object.keys(timeG).sort().map((k) => timeG[k]),
    }
  }, [rawData, dateRange, granularity])
}

// ── Hook: team stats ─────────────────────────────────────
export function useTeamStats(rawData, selectedRiders, dateRange) {
  return useMemo(() => {
    if (!rawData) return []
    const s = dateRange.start ? new Date(dateRange.start) : new Date(0)
    const e = dateRange.end   ? new Date(dateRange.end)   : new Date(8640000000000000)
    const res = {}
    rawData.allRows
      .filter((r) => r._date >= s && r._date <= e && selectedRiders.includes(r._rider))
      .forEach((r) => {
        if (!res[r._rider]) res[r._rider] = { name: r._rider, ops: 0, b2b: 0, avex: 0, total: 0 }
        if (r._type === 'ops') {
          res[r._rider].ops++
        } else {
          res[r._rider].total++
          const c = String(r._canal).trim()
          if (c === '0') res[r._rider].b2b++
          else if (c === '1') res[r._rider].avex++
        }
      })
    return Object.values(res).sort((a, b) => b.total - a.total)
  }, [rawData, selectedRiders, dateRange])
}

// ── Hook: battery / stock stats ──────────────────────────
export function useBatteryStats(rawData, dateRange) {
  return useMemo(() => {
    if (!rawData) return []
    const s = dateRange.start ? new Date(dateRange.start) : new Date(0)
    const e = dateRange.end   ? new Date(dateRange.end)   : new Date(8640000000000000)
    const map = {}
    rawData.rawStock
      .filter((m) => (m._date ? m._date >= s && m._date <= e : true))
      .forEach((m) => {
        const model = findV(m, ['bateria', 'modelo', 'nombre', 'articulo'])
        if (!model) return
        if (!map[model]) map[model] = { name: model, lotesC: new Set(), uC: 0, lotesV: new Set(), totalC: 0, totalV: 0 }
        const t   = String(findV(m, ['tipo']) || '').toLowerCase()
        const amt = parseVal(findV(m, ['monto', 'total']))
        if (t.includes('compra')) {
          map[model].uC++
          map[model].totalC += amt
          const lote = findV(m, ['lote'])
          if (lote) map[model].lotesC.add(String(lote))
        } else if (t.includes('venta')) {
          map[model].totalV += amt
          const lote = findV(m, ['lote'])
          if (lote) map[model].lotesV.add(String(lote))
        }
      })
    return Object.values(map)
  }, [rawData, dateRange])
}
