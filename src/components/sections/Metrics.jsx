import SectionTitle from '../ui/SectionTitle'
import { metrics } from '../../data/metrics'
import { useCounterAnimation } from '../../hooks/useCounterAnimation'

function MetricCard({ metric }) {
  const { ref, count } = useCounterAnimation(metric.value, 2000)
  return (
    <div ref={ref} className="text-center p-6 rounded-xl bg-[#141c2e] border border-[#1e293b]">
      <p className="font-mono text-4xl md:text-5xl font-bold text-[#00d4ff] mb-2">
        {metric.prefix ?? ''}{count}{metric.suffix}
      </p>
      <p className="text-[#e2e8f0] font-semibold text-sm mb-1">{metric.label}</p>
      <p className="text-[#475569] text-xs">{metric.description}</p>
    </div>
  )
}

export default function Metrics() {
  return (
    <section id="metricas" className="section-padding bg-[#0a0e1a]" aria-label="Métricas de impacto">
      <div className="container-xl">
        <SectionTitle
          tag="impact"
          title="Números que falam por si"
          subtitle="Resultados mensuráveis entregues em ambientes reais de produção."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {metrics.map(m => (
            <MetricCard key={m.id} metric={m} />
          ))}
        </div>
      </div>
    </section>
  )
}
