import { CLAUDE_MODEL } from '../config'

// ── Raw API call ─────────────────────────────────────────
export async function askClaude(messages, system = '') {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: CLAUDE_MODEL,
      max_tokens: 1000,
      system,
      messages,
    }),
  })
  const data = await res.json()
  if (data.error) throw new Error(data.error.message)
  return data.content.map((b) => b.text || '').join('')
}

// ── Build a text summary of dashboard data for the prompt ─
export function buildDataContext(stats, data) {
  if (!stats || !data) return ''
  const s = stats.summary
  const ops = s.vol.find((v) => v.titulo === 'Asistencias')
  const bat = s.vol.find((v) => v.titulo === 'Baterías')
  const rOps = s.rev.find((v) => v.titulo === 'Asistencias')
  const rBat = s.rev.find((v) => v.titulo === 'Baterías')

  return `
DATOS DEL DASHBOARD AVEX (servicios automotores – Argentina):
Último registro: ${data.maxDate.toLocaleDateString('es-AR')}

VOLUMEN:
- Asistencias MTD: ${ops?.mtd} | Proyección: ${ops?.proy} | Mes anterior: ${ops?.last}
- Baterías MTD:    ${bat?.mtd} | Proyección: ${bat?.proy} | Mes anterior: ${bat?.last}
- Media diaria:    ${s.avgTotal} total (${s.avgOps} asistencias + ${s.avgBat} baterías)

INGRESOS BRUTOS (USD):
- Asistencias MTD: $${Math.round(rOps?.mtd)} | Proyección: $${Math.round(rOps?.proy)} | Mes anterior: $${Math.round(rOps?.last)}
- Baterías MTD:    $${Math.round(rBat?.mtd)} | Proyección: $${Math.round(rBat?.proy)} | Mes anterior: $${Math.round(rBat?.last)}

LÍDERES:
- Asistencias: ${s.leaders.serv[0]} (${s.leaders.serv[1]} ops)
- Baterías:    ${s.leaders.bat[0]} (${s.leaders.bat[1]} baterías)

MIX DE COBROS: ${s.pData
    .slice(0, 6)
    .map((p) => `${p.label}: ${p.value}`)
    .join(', ')}
`
}

// ── System prompt used in the chat panel ─────────────────
export function buildSystemPrompt(stats, data) {
  const ctx = buildDataContext(stats, data)
  return `Sos el asistente BI de AVEX, empresa de servicios automotores en Argentina.
Respondés preguntas sobre los datos del dashboard en español, de forma directa y útil.
Podés hacer cálculos, comparaciones y sugerencias basándote en los datos.

${ctx}`
}
