import { motion } from 'framer-motion'
import SectionTitle from '../ui/SectionTitle'
import Card from '../ui/Card'
import { cases } from '../../data/cases'

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}
const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function Cases() {
  return (
    <section id="cases" className="section-padding bg-[#0f1629]" aria-label="Depoimentos de clientes">
      <div className="container-xl">
        <SectionTitle
          tag="testimonials"
          title="Parceiros de Sucesso"
          subtitle="O que líderes de tecnologia dizem sobre nossa parceria na evolução de suas infraestruturas."
        />
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {cases.map((c) => (
            <motion.div key={c.id} variants={cardVariants}>
              <Card glowColor="purple" className="h-full p-8 flex flex-col justify-between">
                <div>
                  <svg className="w-8 h-8 text-[#7c3aed]/50 mb-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                  <p className="text-[#e2e8f0] text-sm leading-relaxed mb-6 italic">
                    "{c.testimonial}"
                  </p>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-[#1e293b]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#1e293b] flex items-center justify-center font-mono font-bold text-[#e2e8f0] text-xs">
                      {c.avatar}
                    </div>
                    <div>
                      <p className="font-mono text-sm font-bold text-[#e2e8f0]">{c.name}</p>
                      <p className="text-[#94a3b8] text-xs">{c.role} @ {c.company}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span
                      className="font-mono text-xs font-bold px-2 py-1 rounded bg-[#141c2e] border border-[#1e293b]"
                      style={{ color: c.metricColor }}
                    >
                      {c.metric}
                    </span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
