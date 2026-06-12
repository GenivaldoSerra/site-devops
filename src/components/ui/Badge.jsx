const colorMap = {
  blue:   'bg-blue-500/15 text-blue-400 border-blue-500/30',
  purple: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
  cyan:   'bg-[#00d4ff]/10 text-[#00d4ff] border-[#00d4ff]/30',
  green:  'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  orange: 'bg-orange-500/15 text-orange-400 border-orange-500/30',
  red:    'bg-red-500/15 text-red-400 border-red-500/30',
}

export default function Badge({ label, color = 'cyan', className = '' }) {
  return (
    <span
      className={`
        inline-flex items-center px-2.5 py-0.5
        text-xs font-mono font-medium
        rounded-full border
        ${colorMap[color] ?? colorMap.cyan}
        ${className}
      `}
    >
      {label}
    </span>
  )
}
