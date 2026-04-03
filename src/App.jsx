import { useState, useMemo } from 'react'

// Hooks
import { useSheetData, useStats, useTeamStats, useBatteryStats } from './hooks/useSheetData'

// Components
import Icon       from './components/Icon'
import Modal      from './components/Modal'
import BarChart   from './components/BarChart'
import ChatPanel  from './components/ChatPanel'

// Tabs
import SummaryTab from './tabs/SummaryTab'
import TrendsTab  from './tabs/TrendsTab'
import BatteryTab from './tabs/BatteryTab'
import RidersTab  from './tabs/RidersTab'

const TABS = ['summary', 'trends', 'baterias', 'riders']

export default function App() {
  // ── Data ──────────────────────────────────────────────
  const { rawData, loading, error, loadCloud, loadFile } = useSheetData()

  // ── UI state ──────────────────────────────────────────
  const [tab,             setTab]             = useState('summary')
  const [dateRange,       setDateRange]       = useState({ start: '', end: '' })
  const [chartCfg,        setChartCfg]        = useState({ viewMode: 'service', granularity: 'monthly', accum: false })
  const [selectedRiders,  setSelectedRiders]  = useState([])
  const [hidden,          setHidden]          = useState([])
  const [expandedChart,   setExpandedChart]   = useState(null)
  const [chatOpen,        setChatOpen]        = useState(false)

  // Set default date range when data loads
  useMemo(() => {
    if (!rawData) return
    const { maxDate } = rawData
    const start = new Date(maxDate.getFullYear(), maxDate.getMonth(), 1).toISOString().split('T')[0]
    const end   = new Date(maxDate.getFullYear(), maxDate.getMonth() + 1, 0).toISOString().split('T')[0]
    setDateRange({ start, end })
    setSelectedRiders(rawData.uniqueRiders)
  }, [rawData])

  // ── Derived data ───────────────────────────────────────
  const stats        = useStats(rawData, dateRange, chartCfg.granularity)
  const teamStats    = useTeamStats(rawData, selectedRiders, dateRange)
  const batteryStats = useBatteryStats(rawData, dateRange)

  const filteredTrend = useMemo(() => {
    if (!stats) return []
    const s = dateRange.start ? new Date(dateRange.start) : new Date(0)
    const e = dateRange.end   ? new Date(dateRange.end)   : new Date(8640000000000000)
    return stats.trendData.filter((m) => m.date >= s && m.date <= e)
  }, [stats, dateRange])

  const toggleHidden = (cat) =>
    setHidden((prev) => (prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]))

  // ── Loading screen ────────────────────────────────────
  if (loading && !rawData) {
    return (
      <div className="min-h-screen bg-slate-50 grid-bg flex flex-col items-center justify-center gap-6">
        <div className="font-black text-6xl leading-none tracking-tight">
          <span className="text-slate-500">ave</span><span className="text-amber-500">x</span>
        </div>
        <div className="w-10 h-10 border-4 border-slate-200 border-t-amber-500 rounded-full animate-spin" />
        <p className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.3em] font-mono">Cargando datos...</p>
      </div>
    )
  }

  // ── No-data / error screen ────────────────────────────
  if (!rawData) {
    return (
      <div className="min-h-screen bg-slate-50 grid-bg flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-[40px] shadow-2xl p-12 text-center animate-fade-up">
          <div className="font-black text-5xl leading-none tracking-tight flex justify-center mb-2">
            <span className="text-slate-500">ave</span><span className="text-amber-500">x</span>
          </div>
          <p className="text-slate-400 font-black text-[10px] uppercase tracking-widest mb-10">BI Executive Panel</p>

          {error && (
            <div className="mb-6 p-5 bg-red-50 border border-red-100 rounded-2xl text-left">
              <div className="flex items-center gap-2 mb-2">
                <Icon name="alert" size={16} className="text-red-500" />
                <span className="font-black text-red-600 text-xs uppercase">Error de conexión</span>
              </div>
              <p className="text-red-500 text-xs">{error}</p>
            </div>
          )}

          <button
            onClick={loadCloud}
            className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-sm flex justify-center items-center gap-3 mb-4 hover:bg-slate-800 transition-all shadow-lg"
          >
            <Icon name="refresh" size={18} className={loading ? 'animate-spin' : ''} />
            Reintentar conexión
          </button>

          <label className="w-full py-4 bg-slate-50 border-2 border-dashed border-slate-200 text-slate-500 rounded-2xl font-black text-xs flex justify-center items-center gap-2 cursor-pointer hover:border-amber-300 hover:bg-amber-50/50 transition-all">
            <Icon name="fileUp" size={16} />
            Carga manual .xlsx
            <input type="file" className="hidden" accept=".xlsx" onChange={(e) => loadFile(e.target.files[0])} />
          </label>
        </div>
      </div>
    )
  }

  // ── Main dashboard ────────────────────────────────────
  return (
    <div className="min-h-screen bg-slate-100 pb-24 pt-5">
      {/* ── Floating card header ── */}
      <header className="sticky top-4 z-50 no-print">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-white rounded-3xl shadow-md px-6 py-4 flex items-center justify-between gap-4">
            {/* Logo + live indicator */}
            <div className="flex items-center gap-4">
              <button onClick={() => window.location.reload()} className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-all">
                <Icon name="arrowL" size={20} />
              </button>
              <div>
                <div className="font-black text-3xl leading-none tracking-tight">
                  <span className="text-slate-400">ave</span><span className="text-amber-500">x</span>
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-slate-400 font-bold text-[9px] uppercase tracking-widest font-mono">
                    Live • {rawData.maxDate.toLocaleDateString('es-AR', { month: 'long', year: 'numeric' })}
                  </span>
                </div>
              </div>
            </div>

            {/* Desktop tabs + actions */}
            <div className="flex items-center gap-3">
              <div className="hidden md:flex bg-slate-100 p-1 rounded-2xl gap-1">
                {TABS.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${tab === t ? 'tab-active' : 'text-slate-400 hover:text-slate-600'}`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setChatOpen(true)}
                className="flex items-center gap-2 px-3 sm:px-4 py-2.5 bg-blue-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-wider hover:bg-blue-700 transition-all shadow-sm"
              >
                <Icon name="spark" size={14} className="text-white/80" />
                <span className="hidden sm:inline">Claude</span>
              </button>

              <button
                onClick={loadCloud}
                className="p-2.5 bg-slate-100 text-slate-500 rounded-2xl hover:bg-slate-200 transition-all"
              >
                <Icon name="refresh" size={16} className={loading ? 'animate-spin' : ''} />
              </button>
            </div>
          </div>

          {/* Mobile tabs */}
          <div className="md:hidden mt-2 bg-white rounded-2xl shadow-sm flex gap-1 px-3 py-2 overflow-x-auto">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase whitespace-nowrap transition-all ${tab === t ? 'bg-slate-100 text-slate-900 border-b-2 border-amber-500' : 'text-slate-400'}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* ── Tab content ── */}
      <div className="max-w-6xl mx-auto px-4 md:px-6 pt-6 space-y-6">
        {tab === 'summary'  && <SummaryTab  stats={stats}  rawData={rawData} />}
        {tab === 'trends'   && (
          <TrendsTab
            stats={stats}
            dateRange={dateRange}    setDateRange={setDateRange}
            chartCfg={chartCfg}     setChartCfg={setChartCfg}
            hidden={hidden}          onToggle={toggleHidden}
            onExpand={setExpandedChart}
          />
        )}
        {tab === 'baterias' && <BatteryTab  batteryStats={batteryStats} dateRange={dateRange} setDateRange={setDateRange} />}
        {tab === 'riders'   && (
          <RidersTab
            teamStats={teamStats}   rawData={rawData}
            selectedRiders={selectedRiders} setSelectedRiders={setSelectedRiders}
            dateRange={dateRange}   setDateRange={setDateRange}
          />
        )}
      </div>

      {/* ── Expanded chart modal ── */}
      <Modal open={!!expandedChart} onClose={() => setExpandedChart(null)} title={expandedChart?.title}>
        {expandedChart && (
          <BarChart
            title={expandedChart.title}
            data={filteredTrend}
            cats={expandedChart.cats}
            currency={expandedChart.currency}
            accum={chartCfg.accum}
            hidden={hidden}
            onToggle={toggleHidden}
            expanded={true}
            onExpand={() => {}}
          />
        )}
      </Modal>

      {/* ── Claude chat panel ── */}
      <ChatPanel stats={stats} data={rawData} isOpen={chatOpen} onClose={() => setChatOpen(false)} />

      <footer className="mt-16 text-center text-slate-300 font-bold text-[9px] uppercase tracking-[0.3em] no-print font-mono">
        AVEX Analytics • Claude AI • {new Date().getFullYear()}
      </footer>
    </div>
  )
}
