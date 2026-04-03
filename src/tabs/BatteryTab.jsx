import Icon       from '../components/Icon'
import { fmt$ }   from '../utils/parsers'

export default function BatteryTab({ batteryStats, dateRange, setDateRange }) {
  return (
    <div className="animate-fade-up">
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-8 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-amber-500 rounded-2xl shadow-lg shadow-amber-100">
              <Icon name="truck" size={24} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase tracking-tight">Análisis de Baterías</h2>
              <p className="text-slate-400 text-xs font-bold">{batteryStats.length} modelos en el periodo</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-slate-50 px-4 py-2.5 rounded-2xl border border-slate-100 no-print">
            <Icon name="calendar" size={16} className="text-amber-500" />
            <input
              type="date"
              value={dateRange.start}
              onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
              className="bg-transparent text-[11px] font-black outline-none"
            />
            <span className="text-slate-300">→</span>
            <input
              type="date"
              value={dateRange.end}
              onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
              className="bg-transparent text-[11px] font-black outline-none"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="bg-slate-900 text-[9px] font-black uppercase tracking-widest text-center border-b-4 border-amber-500">
                <th className="p-5 text-left text-white">Modelo</th>
                <th className="p-5 text-slate-400">Lotes Comp.</th>
                <th className="p-5 text-slate-400">Unid. Comp.</th>
                <th className="p-5 text-slate-400">Lotes Vend.</th>
                <th className="p-5 text-slate-400">Inversión</th>
                <th className="p-5 text-slate-400">Recupero</th>
                <th className="p-5 text-amber-500">Ganancia</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-center font-bold">
              {batteryStats.map((b, i) => {
                const gain = b.totalV - b.totalC
                return (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="p-5 text-left font-black text-slate-800">{b.name}</td>
                    <td className="p-5">
                      <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm">{b.lotesC.size}</span>
                    </td>
                    <td className="p-5 text-slate-600">{b.uC}</td>
                    <td className="p-5">
                      <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm">{b.lotesV.size}</span>
                    </td>
                    <td className="p-5 text-slate-400 text-sm">{fmt$(b.totalC)}</td>
                    <td className="p-5 text-slate-600">{fmt$(b.totalV)}</td>
                    <td className={`p-5 text-lg font-black ${gain >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>{fmt$(gain)}</td>
                  </tr>
                )
              })}
              {batteryStats.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-12 text-center text-slate-400 text-sm font-bold">
                    No hay datos de stock en el periodo seleccionado
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
