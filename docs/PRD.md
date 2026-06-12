# PRD — Landing Page DevOps & SRE

**Versão:** 1.0  
**Data:** 24 de abril de 2026  
**Status:** Aprovado para desenvolvimento  
**Stack:** React (Single Page Application)

---

## 1. Visão Geral do Produto

### 1.1 Objetivo

Desenvolver uma landing page profissional e de alto impacto visual voltada para o público de **DevOps Engineers** e **Site Reliability Engineers (SREs)**. A página deve comunicar com clareza os principais serviços e tecnologias dominados pela equipe/empresa, gerando autoridade técnica e conversões (contato, contratação, parceria).

### 1.2 Público-Alvo

| Perfil | Características |
|---|---|
| **DevOps Engineer** | Foco em automação, CI/CD, IaC, containers |
| **SRE** | Foco em confiabilidade, observabilidade, SLAs/SLOs/SLIs |
| **CTO / Tech Lead** | Tomador de decisão, busca credibilidade técnica e ROI |
| **Empresa contratante** | Procura especialistas em cloud e infraestrutura moderna |

### 1.3 Proposta de Valor

> *"Infraestrutura como código. Confiabilidade como cultura. Entrega como velocidade."*

A página posiciona a equipe/empresa como referência em infraestrutura moderna, cobrindo todo o ciclo: provisionamento → deploy → observabilidade → resposta a incidentes.

---

## 2. Escopo do Produto

### 2.1 Plataforma

- **Tipo:** Single Page Application (SPA)
- **Framework:** React 18+
- **Estilo:** Tailwind CSS ou CSS Modules com design system próprio
- **Deploy target:** Vercel / Netlify / S3 + CloudFront
- **Responsividade:** Mobile-first, suporte completo a desktop, tablet e mobile

### 2.2 O que está DENTRO do escopo

- Landing page com todas as seções descritas neste PRD
- Animações e micro-interações
- Formulário de contato com validação client-side
- Integração com serviço de e-mail (EmailJS ou similar)
- SEO básico (meta tags, Open Graph)
- Performance otimizada (Lighthouse ≥ 90)

### 2.3 O que está FORA do escopo (v1.0)

- Autenticação / área logada
- CMS para edição de conteúdo
- Blog / artigos técnicos
- Integração com CRM
- Multi-idioma

---

## 3. Arquitetura de Informação

### 3.1 Estrutura de Seções

```
Landing Page
├── 1. Header / Navegação
├── 2. Hero Section
├── 3. Serviços Principais (6 cards)
│   ├── 3.1 Cloud AWS
│   ├── 3.2 IaC com Terraform
│   ├── 3.3 Kubernetes
│   ├── 3.4 Observabilidade (Grafana + Prometheus)
│   ├── 3.5 CI/CD com GitHub Actions
│   └── 3.6 Segurança & Compliance (diferencial)
├── 4. Métricas / Números de Impacto
├── 5. Stack Tecnológica (Tech Radar visual)
├── 6. Como Trabalhamos (Processo)
├── 7. Cases / Depoimentos
├── 8. Formulário de Contato / CTA
└── 9. Footer
```

---

## 4. Especificações por Seção

---

### 4.1 Header / Navegação

**Componente:** `<Header />`

**Comportamento:**
- Navbar fixa no topo com efeito de blur/glassmorphism ao fazer scroll
- Logo à esquerda (texto ou SVG customizado)
- Links de navegação: Serviços · Stack · Processo · Cases · Contato
- Botão CTA primário: **"Fale com a gente"** → ancora para o formulário
- Menu hamburger para mobile com drawer lateral animado

**Props / Estado:**
```javascript
const [isScrolled, setIsScrolled] = useState(false);
const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
```

---

### 4.2 Hero Section

**Componente:** `<Hero />`

**Conteúdo:**
- **Headline principal:** "Infraestrutura que não para. Entrega que não falha."
- **Subheadline:** "Especialistas em Cloud AWS, Kubernetes, Terraform e observabilidade full-stack para times que não aceitam downtime."
- **CTAs:**
  - Primário: "Ver nossos serviços" (ancora para #servicos)
  - Secundário: "Ver cases" (ancora para #cases)
- **Elemento visual:** Terminal animado com comandos reais sendo digitados (efeito typewriter)

**Efeito do Terminal (typewriter loop):**
```
$ terraform init && terraform apply -auto-approve
$ kubectl get pods -n production --watch
$ gh workflow run deploy.yml --ref main
$ prometheus-query 'rate(http_requests_total[5m])'
```

**Background:** Grid de pontos animado (estilo "matrix tech") ou partículas conectadas

---

### 4.3 Serviços Principais

**Componente:** `<Services />` → `<ServiceCard />`

Cada card deve conter:
- Ícone SVG customizado ou logo oficial da tecnologia
- Nome do serviço
- Descrição técnica (2-3 linhas)
- Lista de capacidades/features (3-5 bullets)
- Tag de categoria (Cloud · IaC · Containers · Observabilidade · CI/CD)
- Hover: elevação + border colorido + leve glow

---

#### 4.3.1 Cloud AWS

**Ícone:** AWS logo  
**Título:** Cloud AWS  
**Descrição:** Arquitetura, migração e otimização de ambientes na AWS com foco em alta disponibilidade, segurança e eficiência de custos.

**Capacidades:**
- Arquitetura Multi-AZ e Multi-Region
- FinOps: otimização de custos (Savings Plans, Reserved Instances)
- IAM, SCPs e segurança com least privilege
- Serviços core: EKS, ECS, RDS, Lambda, S3, CloudFront, Route 53
- Well-Architected Review

---

#### 4.3.2 IaC com Terraform

**Ícone:** Terraform logo  
**Título:** Infrastructure as Code · Terraform  
**Descrição:** Provisionamento declarativo, reproduzível e versionado de toda a infraestrutura cloud com Terraform e Terragrunt.

**Capacidades:**
- Módulos reutilizáveis e composáveis
- State remoto com S3 + DynamoDB lock
- Workspaces por ambiente (dev/staging/prod)
- Integração com GitHub Actions para plan/apply automatizado
- Política de código com tfsec e Checkov

---

#### 4.3.3 Kubernetes

**Ícone:** Kubernetes logo  
**Título:** Kubernetes & Orquestração de Containers  
**Descrição:** Gestão completa de clusters Kubernetes gerenciados (EKS, GKE) ou on-premises, com foco em resiliência e escalabilidade.

**Capacidades:**
- Cluster provisioning e upgrades automatizados
- Helm charts e Kustomize para gestão de manifests
- HPA, VPA e KEDA para auto-scaling inteligente
- Service mesh com Istio ou Linkerd
- GitOps com ArgoCD ou Flux

---

#### 4.3.4 Observabilidade

**Ícone:** Grafana + Prometheus logos  
**Título:** Observabilidade Full-Stack · Grafana & Prometheus  
**Descrição:** Visibilidade completa do sistema com métricas, logs e traces — do cluster ao código de aplicação.

**Capacidades:**
- Stack: Prometheus · Grafana · Loki · Tempo · AlertManager
- Dashboards customizados por serviço e SLO
- Definição e monitoramento de SLIs/SLOs/Error Budgets
- Alertas inteligentes com redução de ruído (routing rules)
- Distributed tracing com OpenTelemetry

---

#### 4.3.5 CI/CD com GitHub Actions

**Ícone:** GitHub Actions logo  
**Título:** Pipelines CI/CD · GitHub Actions  
**Descrição:** Pipelines de entrega contínua rápidos, seguros e rastreáveis, do commit ao ambiente de produção.

**Capacidades:**
- Build, test, lint e security scan automatizados
- Deploy blue/green e canary com rollback automático
- Environments com aprovação manual para produção
- Integração com Terraform (plan/apply) e kubectl
- Reusable workflows e composite actions

---

#### 4.3.6 Segurança & Compliance (diferencial)

**Ícone:** Shield/lock SVG  
**Título:** DevSecOps & Compliance  
**Descrição:** Segurança integrada ao pipeline e à infraestrutura, não como afterthought.

**Capacidades:**
- SAST/DAST com Trivy, Snyk e OWASP ZAP
- Secrets management com AWS Secrets Manager / Vault
- Compliance-as-Code (CIS Benchmarks, SOC2, LGPD)
- Container image scanning e assinatura (cosign)
- Network policies e zero-trust networking

---

### 4.4 Métricas de Impacto

**Componente:** `<Metrics />`

Animação de contagem (counter animation) ao entrar no viewport (Intersection Observer).

| Métrica | Valor | Descrição |
|---|---|---|
| Uptime garantido | 99.9% | SLA médio dos ambientes gerenciados |
| Deploys por semana | 200+ | Volume médio de pipelines executados |
| Tempo médio de deploy | < 8 min | Do commit ao ambiente de produção |
| Redução de custos cloud | 40% | FinOps aplicado a clientes AWS |
| Incidentes detectados antes do usuário | 95% | Cobertura de alertas proativos |
| Clientes atendidos | 30+ | Em múltiplos segmentos e tamanhos |

---

### 4.5 Stack Tecnológica (Tech Radar)

**Componente:** `<TechStack />`

**Layout:** Grade visual de logos organizados por categoria, com efeito de hover e tooltip descritivo.

**Categorias e tecnologias:**

```
Cloud & Infra:      AWS · GCP · Azure · Cloudflare
Containers:         Docker · Kubernetes · Helm · Podman
IaC:                Terraform · Terragrunt · Pulumi · Ansible
CI/CD:              GitHub Actions · ArgoCD · Flux · Jenkins
Observabilidade:    Prometheus · Grafana · Loki · Tempo · OpenTelemetry · Datadog
Segurança:          Vault · Trivy · Snyk · Falco · OPA/Gatekeeper
Linguagens/Scripts: Python · Bash · Go · YAML
```

---

### 4.6 Como Trabalhamos (Processo)

**Componente:** `<Process />`

**Layout:** Timeline horizontal (desktop) ou vertical (mobile) com 5 etapas numeradas

**Etapas:**

1. **Discovery & Assessment** — Análise do ambiente atual, mapeamento de riscos e oportunidades de melhoria
2. **Arquitetura & Planejamento** — Design da solução com foco em resiliência, escalabilidade e custo
3. **Implementação IaC** — Provisionamento da infraestrutura com Terraform, 100% versionado
4. **Automação & Pipelines** — Configuração de CI/CD, testes automatizados e gates de qualidade
5. **Observabilidade & Handoff** — Dashboards, alertas, runbooks e transferência de conhecimento

---

### 4.7 Cases / Depoimentos

**Componente:** `<Cases />`

**Layout:** Carrossel (carousel) com cards de depoimentos + logos de empresas

**Cada card contém:**
- Logo/avatar do cliente (ou placeholder)
- Nome e cargo
- Empresa e segmento
- Depoimento (2-4 linhas)
- Métrica de resultado em destaque (ex: "↓ 60% de custos AWS")

**Casos de uso sugeridos (conteúdo placeholder):**
- Startup fintech: migração para EKS + redução de custos de 55%
- E-commerce: pipeline CI/CD com zero-downtime deploy
- SaaS B2B: observabilidade completa com SLOs definidos
- Empresa de logística: IaC full com Terraform + GitOps com ArgoCD

---

### 4.8 Formulário de Contato / CTA Final

**Componente:** `<Contact />`

**Headline:** "Pronto para levar sua infraestrutura ao próximo nível?"

**Campos do formulário:**
```
Nome *
E-mail *
Empresa
Serviço de interesse (select):
  [ ] Cloud AWS
  [ ] IaC / Terraform
  [ ] Kubernetes
  [ ] Observabilidade
  [ ] CI/CD
  [ ] Consultoria completa
Mensagem *
```

**Validações (client-side):**
- E-mail com regex de validação
- Campos obrigatórios marcados
- Feedback visual em tempo real (border verde/vermelho)
- Loading state no botão de envio
- Mensagem de sucesso/erro após envio

**Integração:** EmailJS (client-side) ou endpoint de API externo

---

### 4.9 Footer

**Componente:** `<Footer />`

**Conteúdo:**
- Logo + tagline
- Links rápidos (mesmos do header)
- Ícones de redes sociais: GitHub · LinkedIn · Twitter/X
- Stack badges: "Built with React · Deployed on AWS · Monitored with Grafana"
- Copyright + Política de Privacidade

---

## 5. Design System

### 5.1 Direção Visual

**Estética:** Terminal dark · Cyberpunk refinado · Industrial técnico  
**Tom:** Autoritativo, técnico, confiante — sem ser arrogante  
**Inspirações:** Linear.app, Vercel, Supabase

### 5.2 Paleta de Cores

```css
/* Cores base */
--color-bg-primary:    #0a0e1a;   /* Fundo principal — azul noite profundo */
--color-bg-secondary:  #0f1629;   /* Cards e seções alternadas */
--color-bg-card:       #141c2e;   /* Cards de serviços */

/* Cores de marca */
--color-accent-primary:   #00d4ff;  /* Ciano elétrico — CTA primário */
--color-accent-secondary: #7c3aed;  /* Roxo técnico — destaques */
--color-accent-success:   #10b981;  /* Verde terminal — métricas positivas */
--color-accent-warning:   #f59e0b;  /* Âmbar — alertas de observabilidade */

/* Texto */
--color-text-primary:   #e2e8f0;  /* Branco suave */
--color-text-secondary: #94a3b8;  /* Cinza médio */
--color-text-muted:     #475569;  /* Cinza escuro / placeholders */

/* Bordas */
--color-border:         #1e293b;
--color-border-accent:  rgba(0, 212, 255, 0.3);
```

### 5.3 Tipografia

```css
/* Display / Headings */
font-family: 'JetBrains Mono', monospace;   /* Para headlines técnicas */

/* Body text */
font-family: 'IBM Plex Sans', sans-serif;   /* Para corpo e UI */

/* Code snippets / terminal */
font-family: 'Fira Code', monospace;        /* Para elementos de código */
```

**Escala tipográfica:**
- H1: 4rem / 700 weight
- H2: 2.5rem / 600 weight
- H3: 1.5rem / 600 weight
- Body: 1rem / 400 weight
- Small/Muted: 0.875rem / 400 weight

### 5.4 Componentes Base

```
Button:
  - Primary: bg ciano + text dark + hover glow
  - Secondary: border ciano + text ciano + hover bg fill
  - Ghost: sem border + text muted + hover text primary

Card:
  - bg: --color-bg-card
  - border: 1px solid --color-border
  - border-radius: 12px
  - hover: border-color --color-border-accent + box-shadow glow ciano

Badge/Tag:
  - Pequenas pills coloridas por categoria
  - Cloud: azul · IaC: roxo · Containers: ciano · Obs: verde · CI/CD: laranja
```

### 5.5 Animações

| Elemento | Animação | Duração |
|---|---|---|
| Hero headline | Fade-in + slide-up staggered | 0.8s |
| Terminal typewriter | Digitação sequencial com cursor | Loop |
| Métricas | Count-up ao entrar no viewport | 2s |
| Service cards | Fade-in staggered ao scroll | 0.5s cada |
| Tech logos | Pulse suave no hover | 0.3s |
| CTA buttons | Scale + glow no hover | 0.2s |
| Progress steps | Draw de linha conectando etapas | 1s |

---

## 6. Estrutura de Componentes React

```
src/
├── components/
│   ├── layout/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── Layout.jsx
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── Services.jsx
│   │   ├── Metrics.jsx
│   │   ├── TechStack.jsx
│   │   ├── Process.jsx
│   │   ├── Cases.jsx
│   │   └── Contact.jsx
│   ├── ui/
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Badge.jsx
│   │   ├── Terminal.jsx       ← Componente do efeito typewriter
│   │   ├── CounterAnimation.jsx
│   │   └── SectionTitle.jsx
│   └── icons/
│       └── TechIcons.jsx      ← SVGs das tecnologias
├── hooks/
│   ├── useIntersectionObserver.js
│   ├── useTypewriter.js
│   └── useCounterAnimation.js
├── data/
│   ├── services.js            ← Dados dos 6 serviços
│   ├── techStack.js           ← Lista de tecnologias
│   ├── metrics.js             ← Números de impacto
│   └── cases.js               ← Depoimentos e cases
├── styles/
│   ├── globals.css
│   └── variables.css
├── App.jsx
└── main.jsx
```

---

## 7. Requisitos Técnicos

### 7.1 Performance (Lighthouse targets)

| Métrica | Meta |
|---|---|
| Performance Score | ≥ 90 |
| Accessibility | ≥ 90 |
| Best Practices | ≥ 90 |
| SEO | ≥ 90 |
| First Contentful Paint | < 1.5s |
| Largest Contentful Paint | < 2.5s |
| Cumulative Layout Shift | < 0.1 |

### 7.2 SEO

```html
<!-- Meta tags obrigatórias -->
<title>DevOps & SRE Services | Cloud AWS, Kubernetes, Terraform</title>
<meta name="description" content="..." />
<meta property="og:title" content="..." />
<meta property="og:image" content="/og-image.png" />
<link rel="canonical" href="https://..." />
```

### 7.3 Acessibilidade

- Todos os elementos interativos com `aria-label`
- Contraste de cores WCAG AA mínimo
- Navegação completa por teclado
- Suporte a `prefers-reduced-motion` para desabilitar animações

### 7.4 Dependências React

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "framer-motion": "^10.x",
    "react-intersection-observer": "^9.x",
    "emailjs-com": "^3.x",
    "react-hook-form": "^7.x"
  },
  "devDependencies": {
    "vite": "^5.x",
    "tailwindcss": "^3.x",
    "eslint": "^8.x",
    "prettier": "^3.x"
  }
}
```

---

## 8. Critérios de Aceite

### 8.1 Funcionais

- [ ] Todas as 9 seções implementadas e com conteúdo real
- [ ] Navegação âncora funcionando corretamente
- [ ] Formulário de contato enviando e-mail com sucesso
- [ ] Formulário exibindo erros de validação corretos
- [ ] Menu mobile funcional com abertura/fechamento animado
- [ ] Carrossel de cases navegável (setas + swipe mobile)
- [ ] Efeito typewriter no terminal funcionando em loop

### 8.2 Visuais

- [ ] Design consistente com o sistema de cores definido
- [ ] Tipografia correta em todos os breakpoints
- [ ] Todas as animações implementadas (sem jank)
- [ ] Hover states em todos os elementos interativos
- [ ] Layout responsivo: mobile (375px), tablet (768px), desktop (1280px)

### 8.3 Técnicos

- [ ] Lighthouse Performance ≥ 90
- [ ] Sem erros de console em produção
- [ ] Build de produção sem warnings críticos
- [ ] Acessibilidade básica implementada
- [ ] Deploy funcional no ambiente target

---

## 9. Roadmap de Versões Futuras

| Versão | Feature |
|---|---|
| v1.1 | Blog técnico com MDX (artigos sobre DevOps/SRE) |
| v1.2 | Multi-idioma (PT/EN) com i18next |
| v1.3 | Dashboard interativo de status de serviços (mock) |
| v2.0 | Área do cliente com login e documentação privada |
| v2.1 | Integração com HubSpot / Pipedrive CRM |

---

## 10. Glossário

| Termo | Definição |
|---|---|
| **SRE** | Site Reliability Engineering — disciplina de engenharia focada em confiabilidade |
| **IaC** | Infrastructure as Code — infraestrutura definida e gerenciada via código |
| **CI/CD** | Continuous Integration / Continuous Delivery — automação de build e deploy |
| **SLO/SLI/SLA** | Objetivos, indicadores e acordos de nível de serviço |
| **GitOps** | Paradigma onde Git é a fonte única de verdade para infraestrutura e apps |
| **FinOps** | Disciplina de otimização de custos em ambientes cloud |
| **MTTR** | Mean Time To Recovery — tempo médio de recuperação após incidente |

---

*Documento criado em: 24/04/2026 · Próxima revisão: pré-início do desenvolvimento*
