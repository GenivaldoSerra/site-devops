export const metrics = [
  { id: 'uptime',    value: 99.9,  suffix: '%',   label: 'Uptime garantido',                   description: 'SLA médio dos ambientes gerenciados' },
  { id: 'deploys',   value: 200,   suffix: '+',   label: 'Deploys por semana',                 description: 'Volume médio de pipelines executados' },
  { id: 'deploy-time', value: 8,   prefix: '< ', suffix: ' min', label: 'Tempo médio de deploy', description: 'Do commit ao ambiente de produção' },
  { id: 'cost',      value: 40,    suffix: '%',   label: 'Redução de custos cloud',            description: 'FinOps aplicado a clientes AWS' },
  { id: 'alerts',    value: 95,    suffix: '%',   label: 'Incidentes detectados antes do usuário', description: 'Cobertura de alertas proativos' },
  { id: 'clients',   value: 30,    suffix: '+',   label: 'Clientes atendidos',                 description: 'Em múltiplos segmentos e tamanhos' },
]
