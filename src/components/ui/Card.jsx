import { motion } from 'framer-motion'

export default function Card({ children, className = '', glowColor = 'cyan', onClick }) {
  const glowMap = {
    cyan:   'hover:border-[#00d4ff]/40 hover:shadow-[0_0_24px_rgba(0,212,255,0.15)]',
    purple: 'hover:border-[#7c3aed]/40 hover:shadow-[0_0_24px_rgba(124,58,237,0.15)]',
    green:  'hover:border-[#10b981]/40 hover:shadow-[0_0_24px_rgba(16,185,129,0.15)]',
    orange: 'hover:border-[#f59e0b]/40 hover:shadow-[0_0_24px_rgba(245,158,11,0.15)]',
  }

  return (
    <motion.div
      onClick={onClick}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`
        bg-[#141c2e] border border-[#1e293b] rounded-xl
        transition-all duration-300 overflow-hidden
        ${glowMap[glowColor] ?? glowMap.cyan}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </motion.div>
  )
}
