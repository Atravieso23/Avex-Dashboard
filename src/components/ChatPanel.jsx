import { useState, useEffect, useRef, useMemo } from 'react'
import Icon from './Icon'
import { askClaude, buildSystemPrompt } from '../utils/claude'

const SUGGESTIONS = [
  '¿Cómo viene el mes?',
  '¿Cuál es la proyección de ingresos?',
  '¿Qué rider tiene mejor desempeño?',
  '¿Hay algo preocupante en los datos?',
]

export default function ChatPanel({ stats, data, isOpen, onClose }) {
  const [messages, setMessages] = useState([])
  const [input, setInput]       = useState('')
  const [loading, setLoading]   = useState(false)
  const endRef                  = useRef(null)

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  const system = useMemo(() => buildSystemPrompt(stats, data), [stats, data])

  const send = async () => {
    if (!input.trim() || loading) return
    const userMsg = { role: 'user', content: input.trim() }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)
    try {
      const reply = await askClaude([...messages, userMsg], system)
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }])
    } catch {
      setMessages((prev) => [...prev, { role: 'assistant', content: 'Error al conectar con Claude.' }])
    }
    setLoading(false)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[200] flex items-end md:items-center justify-center p-0 md:p-8 bg-slate-900/60 backdrop-blur-sm no-print">
      <div className="bg-white w-full md:max-w-xl md:rounded-3xl shadow-2xl flex flex-col h-[85vh] md:h-[70vh] animate-scale-in overflow-hidden">
        {/* Header */}
        <div className="bg-slate-900 p-5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-1.5 bg-amber-500 rounded-lg">
              <Icon name="spark" size={16} className="text-white" />
            </div>
            <div>
              <p className="text-white font-black text-sm">AVEX Intelligence</p>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                <p className="text-slate-400 text-[10px] uppercase tracking-wider">Claude activo</p>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl text-slate-400 hover:text-white transition-all">
            <Icon name="x" size={18} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50">
          {messages.length === 0 && (
            <div className="space-y-4">
              <p className="text-center text-slate-400 text-xs font-bold uppercase tracking-widest pt-4">
                Preguntale algo a Claude sobre tus datos
              </p>
              <div className="grid grid-cols-2 gap-2">
                {SUGGESTIONS.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => setInput(s)}
                    className="text-left p-3 bg-white border border-slate-200 rounded-2xl text-xs font-bold text-slate-600 hover:border-amber-300 hover:bg-amber-50 transition-all"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[85%] p-4 text-[13px] leading-relaxed ${
                  m.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'
                }`}
              >
                {m.content}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="chat-bubble-ai p-4 flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
                ))}
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-slate-100 bg-white flex gap-3 shrink-0">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send()}
            placeholder="Preguntale algo a Claude..."
            className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm outline-none focus:border-amber-300 transition-all font-medium"
          />
          <button
            onClick={send}
            disabled={loading || !input.trim()}
            className="p-3 bg-slate-900 text-white rounded-2xl hover:bg-amber-500 transition-all disabled:opacity-30"
          >
            <Icon name="send" size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
