import { useTypewriter } from '../../hooks/useTypewriter'

const COMMANDS = [
  '$ terraform init && terraform apply -auto-approve',
  '$ kubectl get pods -n production --watch',
  '$ gh workflow run deploy.yml --ref main',
  "$ prometheus-query 'rate(http_requests_total[5m])'",
  '$ argocd app sync production --force',
]

export default function Terminal() {
  const { lines, currentLine } = useTypewriter(COMMANDS, 45, 1400)

  return (
    <div
      className="relative rounded-xl overflow-hidden border border-[#1e293b] bg-[#0a0e1a] shadow-[0_0_40px_rgba(0,212,255,0.08)]"
      role="presentation"
      aria-label="Terminal de comandos DevOps animado"
    >
      {/* Barra de título */}
      <div className="flex items-center gap-2 px-4 py-3 bg-[#0f1629] border-b border-[#1e293b]">
        <span className="w-3 h-3 rounded-full bg-red-500/70" />
        <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
        <span className="w-3 h-3 rounded-full bg-green-500/70" />
        <span className="ml-3 text-xs font-mono text-[#475569]">bash — devops@production</span>
      </div>

      {/* Conteúdo */}
      <div className="p-6 font-code text-sm leading-7 min-h-[200px]">
        {COMMANDS.map((cmd, idx) => {
          const isTyping = idx === currentLine
          const isDone = idx < currentLine || (idx === currentLine && lines[idx] === cmd)
          const isVisible = idx <= currentLine

          if (!isVisible) return null

          const text = lines[idx] ?? ''
          const color = isDone ? '#00d4ff' : '#e2e8f0'

          return (
            <div key={cmd} className="flex items-start gap-2">
              <span style={{ color }} className="whitespace-pre-wrap break-all">
                {text}
              </span>
              {isTyping && text.length < cmd.length && (
                <span className="inline-block w-2 h-4 bg-[#00d4ff] animate-blink ml-0.5 mt-0.5" />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
