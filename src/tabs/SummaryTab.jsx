import MetricCard   from '../components/MetricCard'
import TableSection  from '../components/TableSection'
import AIInsightCard from '../components/AIInsightCard'

export default function SummaryTab({ stats, rawData }) {
  if (!stats) return null
  const { summary } = stats

  return (
    <div className="space-y-8 animate-fade-up">
      <AIInsightCard stats={stats} data={rawData} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <MetricCard
          title="Líder Asistencias"
          value={summary.leaders.serv[1]}
          icon="award"
          subtitle={summary.leaders.serv[0]}
          bg="bg-slate-900"
          color="text-white"
        />
        <MetricCard
          title="Líder Baterías"
          value={summary.leaders.bat[1]}
          icon="battery"
          subtitle={summary.leaders.bat[0]}
          bg="bg-amber-500"
          color="text-white"
        />
        <MetricCard
          title="Registros del Mes"
          value={summary.totalMonth}
          icon="activity"
          subtitle={`Media total: ${summary.avgTotal}/día`}
        />
      </div>

      <TableSection
        title="Volumen Unidades"
        icon="package"
        data={summary.vol}
        currency={false}
        avgOps={summary.avgOps}
        avgBat={summary.avgBat}
      />
      <TableSection
        title="Ingresos Brutos (USD)"
        icon="dollar"
        data={summary.rev}
        currency={true}
      />
    </div>
  )
}
