import * as XLSX from 'xlsx'

// ── Formatters ────────────────────────────────────────────
export const fmt$ = (v) =>
  `$ ${new Intl.NumberFormat('es-AR').format(Math.round(v || 0))}`

export const fmtN = (v) =>
  new Intl.NumberFormat('es-AR').format(Math.round(v || 0))

// ── Date parser ───────────────────────────────────────────
export const parseDate = (val) => {
  if (!val) return null
  if (val instanceof Date) return val
  const s = String(val).trim()
  const p = s.split('/')
  if (p.length === 3) return new Date(p[2], p[1] - 1, p[0])
  const d = new Date(s)
  return isNaN(d.getTime()) ? null : d
}

// ── Number parser (handles AR/US formats, negatives) ─────
export const parseVal = (str) => {
  if (str === null || str === undefined || str === '') return 0
  if (typeof str === 'number') return str
  const v = String(str).trim()
  const c = v.replace(/[^0-9.,]/g, '')
  if (!c) return 0
  let f
  if (c.includes('.') && c.includes(',')) {
    f =
      c.indexOf('.') < c.indexOf(',')
        ? parseFloat(c.replace(/\./g, '').replace(',', '.'))
        : parseFloat(c.replace(/,/g, ''))
  } else if (c.includes(',')) {
    const pts = c.split(',')
    f =
      pts[1].length === 3
        ? parseFloat(c.replace(',', ''))
        : parseFloat(c.replace(',', '.'))
  } else {
    f = parseFloat(c)
  }
  return v.includes('(') || v.includes('-') ? -Math.abs(f) : f
}

// ── Find a value in a row by trying multiple key aliases ─
export const findV = (row, keys) => {
  for (const k of keys) {
    const ck = k.toLowerCase().replace(/[^a-z0-9]/g, '')
    const found = Object.keys(row).find(
      (rk) => rk.toLowerCase().replace(/[^a-z0-9]/g, '') === ck
    )
    if (found !== undefined) return row[found]
  }
  return null
}

// ── Channel classifier ───────────────────────────────────
export const getChannel = (method) => {
  const s = String(method || '').toLowerCase()
  return ['nivel', 'la caja', 'rapihogar'].some((x) => s.includes(x))
    ? 'Indirecto'
    : 'Directo'
}

// ── XLSX parser → { sheetName: rows[] } ─────────────────
export const parseXLSX = (buf) => {
  const wb = XLSX.read(buf, { type: 'array', cellDates: true })
  const res = {}
  wb.SheetNames.forEach((n) => {
    res[n] = XLSX.utils.sheet_to_json(wb.Sheets[n])
  })
  return res
}

// ── Build normalised rows from raw sheet data ────────────
export const buildRows = (sheets) => {
  const rawOps = sheets['Ops'] || []
  const rawBat = sheets['Venta Bateria'] || []
  const rawStock = sheets['Movimiento Stock'] || []

  if (!rawOps.length && !rawBat.length)
    throw new Error('Hojas vacías o formato incorrecto.')

  const rows = [
    ...rawOps.map((r) => ({
      ...r,
      _type: 'ops',
      _date: parseDate(findV(r, ['dia', 'fecha'])),
      _val: parseVal(findV(r, ['usdbruto', 'monto'])),
      _rider: (findV(r, ['rider', 'encargado']) || 'N/A').toUpperCase().trim(),
      _metodo: findV(r, ['metodo', 'pago']) || 'Otros',
      _channel: getChannel(findV(r, ['metodo', 'pago'])),
      _canal: '0',
    })),
    ...rawBat.map((r) => {
      const rc = findV(r, ['canal', 'origen'])
      const cv = rc !== null && rc !== undefined ? String(rc).trim() : '1'
      return {
        ...r,
        _type: 'bat',
        _date: parseDate(findV(r, ['dia', 'fecha'])),
        _val: parseVal(findV(r, ['ventausd', 'usdbruto', 'venta'])),
        _rider: (
          findV(r, ['rider', 'instalo', 'vendedor']) || 'N/A'
        ).toUpperCase().trim(),
        _canal: cv,
        _metodo: 'Venta Directa',
        _channel: 'Directo',
      }
    }),
  ].filter((r) => r._date && !isNaN(r._date.getTime()))

  const stock = rawStock.map((m) => ({
    ...m,
    _date: parseDate(findV(m, ['dia', 'fecha', 'dia_mov'])),
  }))

  const maxDate = new Date(Math.max(...rows.map((r) => r._date.getTime())))
  const uniqueRiders = [...new Set(rows.map((r) => r._rider))].sort()

  return { allRows: rows, rawStock: stock, maxDate, uniqueRiders }
}
