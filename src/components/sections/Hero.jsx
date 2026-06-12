import { motion } from 'framer-motion'
import Button from '../ui/Button'
import Terminal from '../ui/Terminal'

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden"
      aria-label="Seção principal"
    >
      {/* Background grid animado */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(circle, #1e293b 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
        aria-hidden="true"
      />
      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00d4ff]/5 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#7c3aed]/5 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

      <div className="container-xl relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Texto */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            <motion.p variants={itemVariants} className="font-mono text-sm text-[#00d4ff] tracking-widest uppercase mb-4">
              // DevOps & SRE Specialists
            </motion.p>
            <motion.h1
              variants={itemVariants}
              className="font-mono text-4xl md:text-5xl lg:text-[3.5rem] font-bold leading-tight text-[#e2e8f0] mb-6"
            >
              Infraestrutura que{' '}
              <span className="text-[#00d4ff]">não para.</span>
              <br />
              Entrega que{' '}
              <span className="text-[#7c3aed]">não falha.</span>
            </motion.h1>
            <motion.p variants={itemVariants} className="text-[#94a3b8] text-lg leading-relaxed mb-8 max-w-lg">
              Especialistas em Cloud AWS, Kubernetes, Terraform e observabilidade full-stack
              para times que não aceitam downtime.
            </motion.p>
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <Button
                variant="primary"
                onClick={() => document.querySelector('#servicos')?.scrollIntoView({ behavior: 'smooth' })}
                aria-label="Ver nossos serviços"
              >
                Ver nossos serviços
              </Button>
              <Button
                variant="secondary"
                onClick={() => document.querySelector('#cases')?.scrollIntoView({ behavior: 'smooth' })}
                aria-label="Ver cases de sucesso"
              >
                Ver cases
              </Button>
            </motion.div>
          </motion.div>

          {/* Terminal */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: 'easeOut' }}
          >
            <Terminal />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
