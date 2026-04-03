import { useRef, useState, useEffect } from 'react'
import Icon from '../components/Icon'
import { INTERNAL_RIDERS } from '../config'

export default function RidersTab({ teamStats, rawData, selectedRiders, setSelectedRiders, dateRange, setDateRange }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    const handler = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-5 md:p-8 animate-fade-up">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6 md:mb-8">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-slate-900 rounded-2xl">
            <Icon name="users" size={22} className="text-white" />
          </div>
          <div>
            <h2 className="text-xl font-black uppercase tracking-tight">Equipo</h2>
            <p className="text-slate-400 text-xs font-bold">{teamStats.length} personas en el periodo</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto no-print">
          {/* Date filter */}
          <div className="flex items-center gap-2 bg-slate-50 px-4 py-2.5 rounded-2xl border border-slate-100 flex-1 md:flex-none">
            <Icon name="calendar" size={15} className="text-amber-500 shrink-0" />
            <input
              type="date"
              value={dateRange.start}
              onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
              className="bg-transparent text-[11px] font-black outline-none min-w-0 flex-1"
            />
            <span className="text-slate-300">→</span>
            <input
              type="date"
              value={dateRange.end}
              onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
              className="bg-transparent text-[11px] font-black outline-none min-w-0 flex-1"
            />
          </div>

          {/* Rider filter dropdown */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={(e) => { e.stopPropagation(); setMenuOpen(!menuOpen) }}
              className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-2xl font-black text-[10px] uppercase hover:bg-slate-800 transition-all shadow-sm"
            >
              <Icon name="filter" size={14} className="text-amber-500" />
              Filtrar
              <Icon name="chevDown" size={14} />
            </button>

            {menuOpen && (
              <div
                className="absolute right-0 mt-3 w-64 bg-white border border-slate-100 rounded-3xl shadow-2xl z-60 p-5 animate-scale-in"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-100">
                  <button
                    onClick={() => setSelectedRiders(rawData.uniqueRiders.filter((r) => INTERNAL_RIDERS.includes(r)))}
                    className="text-[10px] font-black text-amber-600 bg-amber-50 px-3 py-1.5 rounded-xl uppercase"
                  >
                    Internos
                  </button>
                  <div className="flex gap-3">
                    <button onClick={() => setSelectedRiders(rawData.uniqueRiders)} className="text-[10px] font-black text-slate-400">Todos</button>
                    <button onClick={() => setSelectedRiders([])}                   className="text-[10px] font-black text-slate-400">Ninguno</button>
                  </div>
                </div>
                <div className="max-h-56 overflow-y-auto space-y-1">
                  {rawData.uniqueRiders.map((r) => (
                    <label key={r} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 cursor-pointer text-xs font-bold transition-colors">
                      <input
                        type="checkbox"
                        checked={selectedRiders.includes(r)}
                        onChange={(e) =>
                          setSelectedRiders((prev) =>
                            e.target.checked ? [...prev, r] : prev.filter((x) => x !== r)
                          )
                        }
                        className="w-4 h-4 accent-amber-500"
                      />
                      <span className={INTERNAL_RIDERS.includes(r) ? 'text-amber-600 font-black' : 'text-slate-600'}>{r}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── DESKTOP table (md+) ── */}
      <div className="hidden md:block">
        <div className="grid grid-cols-5 text-center font-black uppercase text-[9px] text-slate-400 border-b border-slate-100 pb-3 mb-3 tracking-widest px-4">
          <span className="text-left">Rider</span>
          <span>Asistencias</span>
          <span>B2B (C.0)</span>
          <span>Avex (C.1)</span>
          <span className="text-amber-600">Total Bat.</span>
        </div>
        <div className="space-y-1">
          {teamStats.map((r, i) => (
            <div key={i} className="grid grid-cols-5 gap-3 px-4 py-4 rounded-2xl hover:bg-slate-50 text-center transition-all">
              <div className="text-left flex items-center gap-3">
                <div className="w-7 h-7 bg-slate-100 text-slate-500 rounded-full flex items-center justify-center text-[10px] font-black shrink-0">{i + 1}</div>
                <span className={`font-black text-sm ${INTERNAL_RIDERS.includes(r.name) ? 'text-amber-600' : 'text-slate-700'}`}>{r.name}</span>
              </div>
              <span className="text-slate-400 font-bold">{r.ops}</span>
              <span className="text-blue-600 font-black">{r.b2b}</span>
              <span className="text-orange-500 font-black">{r.avex}</span>
              <span className="text-amber-700 bg-amber-50 rounded-xl py-1.5 font-black border border-amber-100/60">{r.total}</span>
            </div>
          ))}
          {teamStats.length === 0 && (
            <p className="text-center text-slate-400 text-sm font-bold py-12">
              No hay datos para el periodo y filtros seleccionados
            </p>
          )}
        </div>
      </div>

      {/* ── MOBILE cards (< md) ── */}
      <div className="block md:hidden space-y-3">
        {teamStats.map((r, i) => (
          <div key={i} className="bg-slate-50 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 bg-white text-slate-500 rounded-full flex items-center justify-center text-[10px] font-black shadow-sm shrink-0">{i + 1}</div>
                <span className={`font-black text-sm ${INTERNAL_RIDERS.includes(r.name) ? 'text-amber-600' : 'text-slate-700'}`}>{r.name}</span>
              </div>
              <span className="text-amber-700 bg-amber-50 border border-amber-100/60 rounded-xl px-3 py-1 font-black text-sm">{r.total} bat.</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-white rounded-xl p-2.5">
                <p className="text-[9px] text-slate-400 font-black uppercase">Asist.</p>
                <p className="text-base font-black text-slate-700 mt-0.5">{r.ops}</p>
              </div>
              <div className="bg-white rounded-xl p-2.5">
                <p className="text-[9px] text-blue-400 font-black uppercase">B2B</p>
                <p className="text-base font-black text-blue-600 mt-0.5">{r.b2b}</p>
              </div>
              <div className="bg-white rounded-xl p-2.5">
                <p className="text-[9px] text-orange-400 font-black uppercase">Avex</p>
                <p className="text-base font-black text-orange-500 mt-0.5">{r.avex}</p>
              </div>
            </div>
          </div>
        ))}
        {teamStats.length === 0 && (
          <p className="text-center text-slate-400 text-sm font-bold py-12">
            No hay datos para el periodo y filtros seleccionados
          </p>
        )}
      </div>
    </div>
  )
}
