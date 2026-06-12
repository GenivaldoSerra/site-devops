import { motion } from 'framer-motion'
import SectionTitle from '../ui/SectionTitle'
import { processSteps } from '../../data/cases'

export default function Process() {
  return (
    <section id="processo" className="section-padding bg-[#0a0e1a]" aria-label="Como trabalhamos">
      <div className="container-xl">
        <SectionTitle
          tag="process"
          title="Como Trabalhamos"
          subtitle="Um processo estruturado que garante previsibilidade, qualidade e transferência real de conhecimento."
        />

        {/* Desktop: horizontal | Mobile: vertical */}
        <div className="relative">
          {/* Linha conectora desktop */}
          <div className="hidden lg:block absolute top-8 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#1e293b] to-transparent" aria-hidden="true" />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-4">
            {processSteps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className="relative flex flex-col items-center lg:items-start text-center lg:text-left"
              >
                {/* Número do passo */}
                <div className="relative z-10 w-16 h-16 rounded-full bg-[#141c2e] border-2 border-[#00d4ff]/30 flex items-center justify-center mb-4 shrink-0">
                  <span className="font-mono text-lg font-bold text-[#00d4ff]">{step.number}</span>
                </div>
                <h3 className="font-mono text-sm font-bold text-[#e2e8f0] mb-2 leading-snug">
                  {step.title}
                </h3>
                <p className="text-[#94a3b8] text-xs leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
