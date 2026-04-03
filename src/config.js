// ── Central configuration ──────────────────────────────────
// Change SHEET_URL to point to your own Google Sheet
export const SHEET_URL =
  'https://docs.google.com/spreadsheets/d/1M0TvuaKoe-qoiJmjBaNhtdmHVTlwUnAkBUEV86KF6Zg/edit?gid=0#gid=0'

// Claude model to use for AI insights and chat
export const CLAUDE_MODEL = 'claude-sonnet-4-20250514'

// Riders considered "internal" (highlighted in the team tab)
export const INTERNAL_RIDERS = ['ANDRES', 'ABRAHAM', 'SERGIO', 'MIGUEL']

// Proxy list used to bypass CORS when downloading the sheet
export const PROXIES = [
  (url) => url,
  (url) => `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`,
  (url) => `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(url)}`,
]
