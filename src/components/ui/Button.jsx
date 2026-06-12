import { motion } from 'framer-motion'

const variants = {
  primary: `
    bg-[#00d4ff] text-[#0a0e1a] font-semibold
    hover:shadow-[0_0_20px_rgba(0,212,255,0.5)] hover:scale-105
    focus-visible:ring-2 focus-visible:ring-[#00d4ff]
  `,
  secondary: `
    border border-[#00d4ff] text-[#00d4ff]
    hover:bg-[#00d4ff]/10 hover:shadow-[0_0_16px_rgba(0,212,255,0.3)]
    focus-visible:ring-2 focus-visible:ring-[#00d4ff]
  `,
  ghost: `
    text-[#94a3b8] hover:text-[#e2e8f0]
    focus-visible:ring-2 focus-visible:ring-[#94a3b8]
  `,
}

export default function Button({
  children,
  variant = 'primary',
  className = '',
  disabled = false,
  loading = false,
  onClick,
  type = 'button',
  ...props
}) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      whileHover={{ scale: disabled || loading ? 1 : 1.04 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.97 }}
      transition={{ duration: 0.15 }}
      className={`
        relative inline-flex items-center justify-center gap-2
        px-6 py-3 rounded-lg font-mono text-sm
        transition-all duration-200 cursor-pointer
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {loading && (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
        </svg>
      )}
      {children}
    </motion.button>
  )
}
