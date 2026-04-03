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

      {/* ── DESKTOP (md+) ── */}
      <div className="hidden md:block overflow-x-auto">
        <div className="min-w-[860px]">
          <div className="bg-slate-900 px-8 py-5 grid grid-cols-[24%_repeat(6,12.7%)] gap-2 items-center border-b-4 border-amber-500">
            <div className="flex items-center gap-3">
              <Icon name={icon} size={18} className="text-amber-500" />
              <span className="text-white font-black text-[11px] uppercase tracking-widest">{title}</span>
            </div>
            {['Mes Actual', 'MTD Ant.', 'Var MTD', 'Proyección', 'Mes Ant.', 'Var. Final'].map((h) => (
              <span key={h} className="text-slate-400 font-black text-[9px] uppercase tracking-widest text-center">{h}</span>
            ))}
          </div>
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

      {/* ── MOBILE (< md) ── */}
      <div className="block md:hidden">
        {/* Header */}
        <div className="bg-slate-900 px-5 py-4 flex items-center gap-3 border-b-4 border-amber-500">
          <Icon name={icon} size={16} className="text-amber-500" />
          <span className="text-white font-black text-[11px] uppercase tracking-widest">{title}</span>
        </div>

        {/* Cards */}
        <div className="divide-y divide-slate-100">
          {data.map((row, i) => (
            <div key={i} className="px-5 py-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <span className="text-slate-800 font-black text-base block">{row.titulo}</span>
                  {avgOps && row.titulo === 'Asistencias' && (
                    <span className="text-[10px] text-amber-600 font-black">Media: {avgOps}/día</span>
                  )}
                  {avgBat && row.titulo === 'Baterías' && (
                    <span className="text-[10px] text-amber-600 font-black">Media: {avgBat}/día</span>
                  )}
                </div>
                <span className="text-2xl font-black text-slate-900">{fmt(row.mtd)}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-slate-50 rounded-xl p-2">
                  <p className="text-[9px] text-slate-400 font-black uppercase">MTD Ant.</p>
                  <p className="text-sm font-bold text-slate-500 mt-0.5">{fmt(row.mtdLast)}</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-2">
                  <p className="text-[9px] text-slate-400 font-black uppercase">Var MTD</p>
                  <p className={`text-sm font-black mt-0.5 ${varCls(pct(row.mtd, row.mtdLast))}`}>{pct(row.mtd, row.mtdLast)}%</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-2">
                  <p className="text-[9px] text-slate-400 font-black uppercase">Proyección</p>
                  <p className="text-sm font-bold text-slate-600 mt-0.5">{fmt(row.proy)}</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-2">
                  <p className="text-[9px] text-slate-400 font-black uppercase">Mes Ant.</p>
                  <p className="text-sm font-bold text-slate-500 mt-0.5">{fmt(row.last)}</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-2 col-span-2">
                  <p className="text-[9px] text-slate-400 font-black uppercase">Var. Final</p>
                  <p className={`text-sm font-black mt-0.5 ${varCls(pct(row.proy, row.last))}`}>{pct(row.proy, row.last)}%</p>
                </div>
              </div>
            </div>
          ))}

          {/* Total */}
          <div className="px-5 py-5 bg-amber-50/50">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-amber-900 font-black">
                <Icon name="sigma" size={16} className="text-amber-500" /> TOTAL
              </div>
              <span className="text-2xl font-black text-amber-900">{fmt(tot.mtd)}</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-amber-100/50 rounded-xl p-2">
                <p className="text-[9px] text-amber-700 font-black uppercase">MTD Ant.</p>
                <p className="text-sm font-bold text-slate-500 mt-0.5">{fmt(tot.mtdLast)}</p>
              </div>
              <div className="bg-amber-100/50 rounded-xl p-2">
                <p className="text-[9px] text-amber-700 font-black uppercase">Var MTD</p>
                <p className={`text-sm font-black mt-0.5 ${varCls(pct(tot.mtd, tot.mtdLast))}`}>{pct(tot.mtd, tot.mtdLast)}%</p>
              </div>
              <div className="bg-amber-100/50 rounded-xl p-2">
                <p className="text-[9px] text-amber-700 font-black uppercase">Proyección</p>
                <p className="text-sm font-bold text-slate-600 mt-0.5">{fmt(tot.proy)}</p>
              </div>
              <div className="bg-amber-100/50 rounded-xl p-2">
                <p className="text-[9px] text-amber-700 font-black uppercase">Mes Ant.</p>
                <p className="text-sm font-bold text-slate-500 mt-0.5">{fmt(tot.last)}</p>
              </div>
              <div className="bg-amber-100/50 rounded-xl p-2 col-span-2">
                <p className="text-[9px] text-amber-700 font-black uppercase">Var. Final</p>
                <span className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-black mt-0.5 ${pct(tot.proy, tot.last) >= 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-600'}`}>
                  {pct(tot.proy, tot.last)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}
