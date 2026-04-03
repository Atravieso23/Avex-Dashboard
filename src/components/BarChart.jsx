import Icon from './Icon'

const COLORS = {
  asistencias: '#0f172a', baterias: '#f59e0b',
  directo: '#f59e0b',     indirecto: '#2563eb',
  asistenciasrev: '#0f172a', bateriasrev: '#f59e0b',
  directorev: '#f59e0b',     indirectorev: '#2563eb',
}

const LABELS = {
  asistencias: 'Asistencias', baterias: 'Baterías',
  directo: 'Directo (avex)', indirecto: 'Indirecto (seguros)',
  asistenciasrev: 'Asistencias', bateriasrev: 'Baterías',
  directorev: 'Directo',         indirectorev: 'Indirecto',
}

export default function BarChart({ title, data, cats, currency = false, accum = false, hidden = [], onToggle, onExpand, expanded = false }) {
  const active = cats.filter((c) => !hidden.includes(c.toLowerCase()))
  const maxV   = Math.max(
    ...data.map((d) =>
      accum
        ? active.reduce((s, c) => s + (d[c] || 0), 0)
        : Math.max(...active.map((c) => d[c] || 0), 0)
    ),
    0.1
  )

  const getColor = (c) => COLORS[c.toLowerCase()] || '#94a3b8'
  const getLabel = (c) => LABELS[c.toLowerCase()] || c

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 animate-fade-up">
      {/* Legend + controls */}
      <div className="flex items-start justify-between mb-8 flex-wrap gap-4">
        <h3 className="font-black text-slate-800 text-base uppercase flex items-center gap-2">
          <Icon name="bar" size={18} className="text-amber-500" /> {title}
        </h3>
        <div className="flex items-center gap-3 flex-wrap">
          {cats.map((c) => {
            const isHidden = hidden.includes(c.toLowerCase())
            return (
              <button
                key={c}
                onClick={() => onToggle(c.toLowerCase())}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[10px] font-black uppercase transition-all ${
                  isHidden ? 'bg-slate-50 border-slate-100 text-slate-300' : 'bg-white border-slate-200 text-slate-600 shadow-sm'
                }`}
              >
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: isHidden ? '#cbd5e1' : getColor(c) }} />
                {getLabel(c)}
              </button>
            )
          })}
          {!expanded && (
            <button onClick={onExpand} className="p-2 hover:bg-slate-50 rounded-xl text-slate-400 transition-all no-print">
              <Icon name="maximize" size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Bars */}
      <div className={`flex items-end gap-px border-b border-slate-100 pb-2 ${expanded ? 'h-[500px]' : 'h-[280px]'}`}>
        {data.map((d, i) => {
          const total = active.reduce((s, c) => s + (d[c] || 0), 0)
          return (
            <div key={i} className="flex-1 flex flex-col items-center h-full justify-end min-w-0">
              <div className="w-full h-full flex items-end px-0.5">
                {accum ? (
                  <div className="w-full flex flex-col-reverse items-center h-full justify-start relative">
                    {active.map((c) => {
                      const v = d[c] || 0
                      const h = (v / maxV) * 85
                      if (!h) return null
                      return (
                        <div
                          key={c}
                          className="w-full relative flex justify-center items-center overflow-hidden bar-enter"
                          style={{ height: `${h}%`, backgroundColor: getColor(c) }}
                        >
                          {h > 10 && (
                            <span className="text-[8px] text-white font-black">
                              {currency ? `$${Math.round(v)}` : v}
                            </span>
                          )}
                        </div>
                      )
                    })}
                    {total > 0 && (
                      <span
                        className="absolute font-black text-[9px] text-slate-800 whitespace-nowrap"
                        style={{ bottom: `${(total / maxV) * 85 + 2}%` }}
                      >
                        {currency ? `$${Math.round(total)}` : total}
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="flex items-end justify-center w-full h-full gap-0.5">
                    {active.map((c) => {
                      const v = d[c] || 0
                      const h = (v / maxV) * 85
                      return (
                        <div
                          key={c}
                          className="flex-1 rounded-t-sm relative bar-enter"
                          style={{ height: `${h}%`, backgroundColor: getColor(c) }}
                        >
                          {v > 0 && (
                            <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[8px] font-black text-slate-700 whitespace-nowrap">
                              {currency ? `$${Math.round(v)}` : v}
                            </span>
                          )}
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
              <span className="text-[8px] font-bold text-slate-400 mt-2 rotate-45 origin-left whitespace-nowrap">
                {d.label}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
