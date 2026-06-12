import { motion } from 'framer-motion'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import SectionTitle from '../ui/SectionTitle'
import { services } from '../../data/services'

const categoryColorMap = {
  Cloud:          'blue',
  IaC:            'purple',
  Containers:     'cyan',
  Observabilidade:'green',
  'CI/CD':        'orange',
  Segurança:      'red',
}

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}
const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function Services() {
  return (
    <section id="servicos" className="section-padding bg-[#0f1629]" aria-label="Serviços principais">
      <div className="container-xl">
        <SectionTitle
          tag="services"
          title="O que entregamos"
          subtitle="Soluções completas de DevOps e SRE para times que constroem e operam software crítico."
        />
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map(service => (
            <motion.div key={service.id} variants={cardVariants}>
              <Card glowColor={categoryColorMap[service.category] ?? 'cyan'} className="h-full p-6 flex flex-col gap-4">
                {/* Header do card */}
                <div className="flex items-start justify-between">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-xs font-mono font-bold"
                    style={{ background: `${service.accentColor}18`, color: service.accentColor, border: `1px solid ${service.accentColor}30` }}
                  >
                    {service.icon.slice(0, 2).toUpperCase()}
                  </div>
                  <Badge label={service.category} color={categoryColorMap[service.category] ?? 'cyan'} />
                </div>

                <h3 className="font-mono text-base font-semibold text-[#e2e8f0] leading-snug">
                  {service.title}
                </h3>

                <p className="text-[#94a3b8] text-sm leading-relaxed flex-1">
                  {service.description}
                </p>

                <ul className="flex flex-col gap-1.5">
                  {service.capabilities.map(cap => (
                    <li key={cap} className="flex items-start gap-2 text-xs text-[#94a3b8]">
                      <span style={{ color: service.accentColor }} className="mt-0.5 shrink-0">▸</span>
                      {cap}
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
