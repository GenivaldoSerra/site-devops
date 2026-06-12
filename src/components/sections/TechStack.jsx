import { motion } from 'framer-motion'
import SectionTitle from '../ui/SectionTitle'
import { techStack } from '../../data/techStack'

function TechItem({ name, color }) {
  return (
    <motion.div
      whileHover={{ scale: 1.08, transition: { duration: 0.2 } }}
      title={name}
      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#0f1629] border border-[#1e293b] hover:border-[#00d4ff]/30 transition-all duration-200 cursor-default"
    >
      <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: color }} />
      <span className="text-xs font-mono text-[#94a3b8] group-hover:text-[#e2e8f0]">{name}</span>
    </motion.div>
  )
}

export default function TechStack() {
  return (
    <section id="stack" className="section-padding bg-[#0f1629]" aria-label="Stack tecnológica">
      <div className="container-xl">
        <SectionTitle
          tag="tech-radar"
          title="Nossa Stack Tecnológica"
          subtitle="Ferramentas e plataformas que utilizamos diariamente para entregar infraestrutura de classe mundial."
        />
        <div className="flex flex-col gap-8">
          {techStack.map(group => (
            <div key={group.category}>
              <p className="font-mono text-xs text-[#475569] uppercase tracking-widest mb-3">
                {`// ${group.category}`}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map(item => (
                  <TechItem key={item.name} name={item.name} color={item.color} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
