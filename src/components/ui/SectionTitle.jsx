import { motion } from 'framer-motion'

export default function SectionTitle({ tag, title, subtitle, align = 'center', className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-16 ${align === 'center' ? 'text-center' : 'text-left'} ${className}`}
    >
      {tag && (
        <p className="font-mono text-sm text-[#00d4ff] tracking-widest uppercase mb-3">
          {`// ${tag}`}
        </p>
      )}
      <h2 className="font-mono text-3xl md:text-4xl font-bold text-[#e2e8f0] leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-[#94a3b8] text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
