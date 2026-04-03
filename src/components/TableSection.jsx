import Icon from './Icon'
import { fmt$, fmtN } from '../utils/parsers'

const pct    = (a, b) => (b ? (((a - b) / Math.abs(b)) * 100).toFixed(1) : 0)
const varCls = (v)    => (v >= 0 ? 'text-emerald-600' : 'text-red-500')

export default function TableSection({ title, icon, data, currency = false, avgOps, avgBat }) {
  const fmt = (v) => (currency ? fmt$(v) : fmtN(v))
  const tot = data.reduce(
    (a, r) => ({ mtd: a.mtd + r.mtd, mtdLast: a.mtdLast + r.mtdLast, proy: a.proy + r.proy, last: a.last + r.last }),
    { mtd: 0, mtdLast: 0, proy: 0, last: 0 }
  )

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden animate-fade-up">
      <div className="overflow-x-auto">
        <div className="min-w-[860px]">
          {/* Header */}
          <div className="bg-slate-900 px-8 py-5 grid grid-cols-[24%_repeat(6,12.7%)] gap-2 items-center border-b-4 border-amber-500">
            <div className="flex items-center gap-3">
              <Icon name={icon} size={18} className="text-amber-500" />
              <span className="text-white font-black text-[11px] uppercase tracking-widest">{title}</span>
            </div>
            {['Mes Actual', 'MTD Ant.', 'Var MTD', 'Proyección', 'Mes Ant.', 'Var. Final'].map((h) => (
              <span key={h} className="text-slate-400 font-black text-[9px] uppercase tracking-widest text-center">{h}</span>
            ))}
          </div>

          {/* Rows */}
          <div className="divide-y divide-slate-50">
            {data.map((row, i) => (
              <div key={i} className="grid grid-cols-[24%_repeat(6,12.7%)] gap-2 px-8 py-5 items-center hover:bg-slate-50/70 transition-colors text-center">
                <div className="text-left">
                  <span className="text-slate-800 font-black text-base block">{row.titulo}</span>
                  {avgOps && row.titulo === 'Asistencias' && (
                    <span className="text-[10px] text-amber-600 font-black">Media: {avgOps}/día</span>
                  )}
                  {avgBat && row.titulo === 'Baterías' && (
                    <span className="text-[10px] text-amber-600 font-black">Media: {avgBat}/día</span>
                  )}
                </div>
                <span className="text-lg font-black text-slate-900">{fmt(row.mtd)}</span>
                <span className="text-slate-400 font-bold text-sm">{fmt(row.mtdLast)}</span>
                <span className={`text-[11px] font-black ${varCls(pct(row.mtd, row.mtdLast))}`}>{pct(row.mtd, row.mtdLast)}%</span>
                <span className="text-slate-600 font-black text-sm">{fmt(row.proy)}</span>
                <span className="text-slate-400 font-bold text-sm">{fmt(row.last)}</span>
                <span className={`text-[11px] font-black ${varCls(pct(row.proy, row.last))}`}>{pct(row.proy, row.last)}%</span>
              </div>
            ))}

            {/* Total row */}
            <div className="grid grid-cols-[24%_repeat(6,12.7%)] gap-2 px-8 py-5 items-center bg-amber-50/40 text-center">
              <div className="flex items-center gap-2 text-amber-900 font-black text-base">
                <Icon name="sigma" size={18} className="text-amber-500" /> TOTAL
              </div>
              <span className="text-2xl font-black text-amber-900">{fmt(tot.mtd)}</span>
              <span className="text-slate-500 font-bold text-sm">{fmt(tot.mtdLast)}</span>
              <span className={`text-[11px] font-black ${varCls(pct(tot.mtd, tot.mtdLast))}`}>{pct(tot.mtd, tot.mtdLast)}%</span>
              <span className="text-slate-700 font-black">{fmt(tot.proy)}</span>
              <span className="text-slate-500 font-bold text-sm">{fmt(tot.last)}</span>
              <span className="inline-flex justify-center">
                <span className={`px-2 py-0.5 rounded-full text-[11px] font-black ${pct(tot.proy, tot.last) >= 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-600'}`}>
                  {pct(tot.proy, tot.last)}%
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
