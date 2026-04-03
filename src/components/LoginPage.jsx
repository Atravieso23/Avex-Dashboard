import { useState } from 'react'

const PASS = 'motoraton3466'

export default function LoginPage({ onLogin }) {
  const [password, setPassword] = useState('')
  const [error,    setError]    = useState(false)
  const [shaking,  setShaking]  = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (password === PASS) {
      onLogin()
    } else {
      setError(true)
      setShaking(true)
      setTimeout(() => setShaking(false), 400)
    }
  }

  return (
    <div className="min-h-screen bg-[#0e0e0e] flex items-center justify-center p-4">
      <div className={`bg-[#1c1c1e] rounded-2xl p-10 w-full max-w-sm shadow-2xl border border-white/5 transition-all ${shaking ? 'animate-shake' : ''}`}>

        {/* Logo */}
        <div className="text-center mb-7">
          <div className="font-black text-6xl tracking-tight leading-none mb-4">
            <span className="text-slate-500">ave</span><span className="text-amber-500">x</span>
          </div>
          <h1 className="text-white font-bold text-lg tracking-wide">AVEX</h1>
          <p className="text-slate-500 text-sm mt-1">Panel interno · Ingresá tu clave</p>
        </div>

        <hr className="border-white/10 mb-7" />

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-slate-400 text-[10px] font-bold uppercase tracking-widest block mb-2">
              Contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(false) }}
              className={`w-full bg-[#2c2c2e] text-white rounded-xl px-4 py-3.5 outline-none border-2 transition-all placeholder:text-slate-600 ${
                error ? 'border-red-500/70' : 'border-transparent focus:border-amber-500/60'
              }`}
              placeholder="••••••••••"
              autoFocus
            />
            {error && (
              <p className="text-red-400 text-xs mt-2 font-medium">Contraseña incorrecta</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-amber-500 hover:bg-amber-400 active:scale-[0.98] text-slate-900 font-black py-3.5 rounded-xl transition-all text-sm tracking-wide shadow-lg shadow-amber-500/20"
          >
            Ingresar →
          </button>
        </form>
      </div>
    </div>
  )
}
