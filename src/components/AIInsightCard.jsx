import { useState, useEffect, useCallback } from 'react'
import Icon from './Icon'
import { askClaude, buildDataContext } from '../utils/claude'

export default function AIInsightCard({ stats, data }) {
  const [insight, setInsight] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone]       = useState(false)

  const generate = useCallback(async () => {
    if (!stats || !data) return
    setLoading(true)
    setInsight('')
    setDone(false)
    try {
      const ctx  = buildDataContext(stats, data)
      const text = await askClaude(
        [{ role: 'user', content: 'Analizá estos datos del dashboard y dame 3-4 insights breves y accionables. Sé directo y específico. Usá emojis de forma sutil.' }],
        `Sos un analista BI experto para AVEX, empresa de servicios automotores en Argentina.\n\n${ctx}\n\nRespondé en español, de forma concisa y accionable.`
      )
      setInsight(text)
    } catch {
      setInsight('No se pudo conectar con Claude. Verificá tu conexión.')
    }
    setLoading(false)
    setDone(true)
  }, [stats, data])

  useEffect(() => {
    if (stats && data && !done && !loading) generate()
  }, [stats, data]) // eslint-disable-line

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-amber-400/5 rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="relative">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500 rounded-xl">
              <Icon name="spark" size={18} className="text-white" />
            </div>
            <div>
              <p className="font-black text-white text-sm uppercase tracking-widest">Claude AI</p>
              <p className="text-slate-400 text-[10px] uppercase tracking-wider">Análisis inteligente</p>
            </div>
          </div>
          <button
            onClick={generate}
            disabled={loading}
            className="p-2 bg-white/10 hover:bg-white/20 rounded-xl transition-all text-slate-300 hover:text-white disabled:opacity-50"
          >
            <Icon name="refresh" size={16} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[100, 85, 92].map((w, i) => (
              <div key={i} className="h-3 rounded-full bg-white/10 shimmer-bg" style={{ width: `${w}%` }} />
            ))}
          </div>
        ) : (
          <p className="text-slate-200 text-sm leading-relaxed whitespace-pre-line">{insight}</p>
        )}
      </div>
    </div>
  )
}
