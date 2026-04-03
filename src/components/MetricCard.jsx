import Icon from './Icon'
import { fmt$, fmtN } from '../utils/parsers'

export default function MetricCard({
  title,
  value,
  subtitle,
  icon,
  currency = false,
  bg    = 'bg-amber-50',
  color = 'text-amber-600',
}) {
  return (
    <div className="metric-shine rounded-3xl p-6 flex items-start gap-5 hover:shadow-lg transition-all duration-300 animate-fade-up">
      <div className={`p-3.5 ${bg} ${color} rounded-2xl shrink-0`}>
        <Icon name={icon} size={26} />
      </div>
      <div className="min-w-0">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 truncate">
          {title}
        </p>
        <p className="text-2xl font-black text-slate-900 leading-tight truncate">
          {currency ? fmt$(value) : fmtN(value)}
        </p>
        {subtitle && (
          <p className="text-[10px] text-slate-500 font-bold mt-1 uppercase truncate">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  )
}
