export const cases = [
  {
    id: 1,
    name: 'Ana Rodrigues',
    role: 'CTO',
    company: 'FinTech Nexus',
    segment: 'Serviços Financeiros',
    avatar: 'AR',
    testimonial: 'Migramos para EKS com zero downtime e reduzimos nosso custo de infraestrutura em 55%. A equipe tem domínio técnico impressionante e entregou dentro do prazo.',
    metric: '↓ 55% custo AWS',
    metricColor: '#10b981',
  },
  {
    id: 2,
    name: 'Carlos Mendes',
    role: 'VP Engineering',
    company: 'ShopRapid',
    segment: 'E-commerce',
    avatar: 'CM',
    testimonial: 'Implementaram nosso pipeline de CI/CD com deploy blue/green. Agora fazemos dezenas de releases por dia sem incidentes. Jornada de semanas para minutos.',
    metric: '0 downtime em deploys',
    metricColor: '#00d4ff',
  },
  {
    id: 3,
    name: 'Priya Sharma',
    role: 'Head of SRE',
    company: 'DataFlow SaaS',
    segment: 'B2B SaaS',
    avatar: 'PS',
    testimonial: 'A stack de observabilidade com Grafana e Prometheus nos deu visibilidade total. Definimos SLOs reais e reduzimos o MTTR de horas para minutos.',
    metric: 'MTTR: horas → minutos',
    metricColor: '#7c3aed',
  },
  {
    id: 4,
    name: 'Roberto Faria',
    role: 'Infrastructure Lead',
    company: 'LogiTrans',
    segment: 'Logística',
    avatar: 'RF',
    testimonial: 'Toda nossa infra virou código com Terraform. Agora provisionamos um ambiente completo em minutos com GitOps via ArgoCD. Incrível.',
    metric: 'IaC 100% versionado',
    metricColor: '#f59e0b',
  },
]

export const processSteps = [
  {
    number: '01',
    title: 'Discovery & Assessment',
    description: 'Análise do ambiente atual, mapeamento de riscos e oportunidades de melhoria.',
  },
  {
    number: '02',
    title: 'Arquitetura & Planejamento',
    description: 'Design da solução com foco em resiliência, escalabilidade e custo.',
  },
  {
    number: '03',
    title: 'Implementação IaC',
    description: 'Provisionamento da infraestrutura com Terraform, 100% versionado.',
  },
  {
    number: '04',
    title: 'Automação & Pipelines',
    description: 'Configuração de CI/CD, testes automatizados e gates de qualidade.',
  },
  {
    number: '05',
    title: 'Observabilidade & Handoff',
    description: 'Dashboards, alertas, runbooks e transferência de conhecimento.',
  },
]
