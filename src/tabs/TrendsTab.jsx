import { useMemo } from 'react'
import BarChart from '../components/BarChart'
import Icon     from '../components/Icon'

export default function TrendsTab({ stats, dateRange, setDateRange, chartCfg, setChartCfg, hidden, onToggle, onExpand }) {
  const filteredTrend = useMemo(() => {
    if (!stats) return []
    const s = dateRange.start ? new Date(dateRange.start) : new Date(0)
    const e = dateRange.end   ? new Date(dateRange.end)   : new Date(8640000000000000)
    return stats.trendData.filter((m) => m.date >= s && m.date <= e)
  }, [stats, dateRange])

  if (!stats) return null

  const isService = chartCfg.viewMode === 'service'
  const volCats   = isService ? ['asistencias', 'baterias']       : ['directo', 'indirecto']
  const revCats   = isService ? ['asistenciasrev', 'bateriasrev'] : ['directorev', 'indirectorev']
  const totalPData = stats.summary.pData.reduce((a, c) => a + c.value, 0) || 1

  return (
    <div className="space-y-8 animate-fade-up">
      {/* Controls */}
      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm no-print">
        <div className="flex flex-col gap-3 md:flex-row md:flex-wrap md:gap-6 md:items-center md:justify-between">
          <div className="flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center md:gap-4">
            {/* Date range */}
            <div className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100 w-full md:w-auto">
              <Icon name="calendar" size={15} className="text-amber-500 shrink-0" />
              <input
                type="date"
                value={dateRange.start}
                onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                className="bg-transparent text-[11px] font-black outline-none min-w-0 flex-1"
              />
              <span className="text-slate-300 text-sm">→</span>
              <input
                type="date"
                value={dateRange.end}
                onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                className="bg-transparent text-[11px] font-black outline-none min-w-0 flex-1"
              />
            </div>

            <div className="flex gap-3">
              {/* Granularity */}
              <div className="flex bg-slate-100 p-1 rounded-xl gap-1 flex-1 md:flex-none">
                {[['monthly', 'Mes'], ['daily', 'Día']].map(([val, label]) => (
                  <button
                    key={val}
                    onClick={() => setChartCfg({ ...chartCfg, granularity: val })}
                    className={`flex-1 md:flex-none px-3 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all ${chartCfg.granularity === val ? 'bg-white shadow-sm text-slate-800' : 'text-slate-400'}`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {/* View mode */}
              <div className="flex bg-slate-100 p-1 rounded-xl gap-1 flex-1 md:flex-none">
                {[['service', 'Servicio'], ['channel', 'Canal']].map(([val, label]) => (
                  <button
                    key={val}
                    onClick={() => setChartCfg({ ...chartCfg, viewMode: val })}
                    className={`flex-1 md:flex-none px-3 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all ${chartCfg.viewMode === val ? 'bg-white shadow-sm text-slate-800' : 'text-slate-400'}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Stacked toggle */}
          <button
            onClick={() => setChartCfg({ ...chartCfg, accum: !chartCfg.accum })}
            className={`w-full md:w-auto px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${chartCfg.accum ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-400'}`}
          >
            {chartCfg.accum ? 'Acoplado ✓' : 'Separado'}
          </button>
        </div>
      </div>

      {/* Volume chart */}
      <BarChart
        title={isService ? 'Volumen: Asistencias vs Baterías' : 'Volumen: Directo vs Indirecto'}
        data={filteredTrend}
        cats={volCats}
        currency={false}
        accum={chartCfg.accum}
        hidden={hidden}
        onToggle={onToggle}
        onExpand={() => onExpand({ title: 'Volumen Detallado', cats: volCats, currency: false })}
      />

      {/* Revenue chart */}
      <BarChart
        title="Ingresos Brutos (USD)"
        data={filteredTrend}
        cats={revCats}
        currency={true}
        accum={chartCfg.accum}
        hidden={hidden}
        onToggle={onToggle}
        onExpand={() => onExpand({ title: 'Ingresos Detallados', cats: revCats, currency: true })}
      />

      {/* Payment mix table */}
      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
        <h3 className="font-black text-slate-400 text-[10px] uppercase tracking-widest mb-6">
          Mix de Cobros (periodo seleccionado)
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100 text-[10px] font-black uppercase text-slate-400">
                <th className="text-left pb-3 pl-3">Método</th>
                <th className="text-center pb-3">Cantidad</th>
                <th className="text-right pb-3 pr-3">Participación</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {stats.summary.pData.map((d, i) => {
                const pct = Math.round((d.value / totalPData) * 100)
                return (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="py-4 pl-3 font-bold text-slate-700 text-sm">{d.label}</td>
                    <td className="py-4 text-center font-black">{d.value}</td>
                    <td className="py-4 pr-3 text-right">
                      <span className="font-black text-amber-600 text-sm">{pct}%</span>
                      <div className="mt-1 h-1 bg-slate-100 rounded-full overflow-hidden w-24 ml-auto">
                        <div className="h-full bg-amber-400 rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
