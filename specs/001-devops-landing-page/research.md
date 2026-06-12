# Research & Technical Decisions: devops-landing-page

## 1. Vite + React 18
- **Decision**: Utilizar Vite como bundler padrão para React 18.
- **Rationale**: Vite oferece tempo de inicialização (cold start) quase instantâneo e Hot Module Replacement (HMR) ultrarrápido comparado ao Create React App (Webpack), o que acelera o desenvolvimento e está alinhado com nossa meta de alta performance.
- **Alternatives considered**: Next.js (SSG) foi considerado, mas para uma SPA sem rotas complexas ou necessidade de SEO do lado do servidor (Server-Side Rendering avançado), o React puro + Vite é mais enxuto e suficientemente performático para atingir o Lighthouse 90+.

## 2. Tailwind CSS
- **Decision**: Utilizar Tailwind CSS para estilização completa da aplicação.
- **Rationale**: Permite prototipagem rápida e garante consistência visual utilizando design tokens (cores hexadecimais, fontes) definidos no arquivo de configuração do Tailwind (`tailwind.config.js`). Além disso, elimina o código CSS morto no build de produção.
- **Alternatives considered**: CSS Modules e Styled Components, que embora válidos, não escalam tão rapidamente e não impõem um sistema utilitário restrito de design nativamente.

## 3. Framer Motion & react-intersection-observer
- **Decision**: Combinação de Framer Motion para orquestração das animações complexas e `react-intersection-observer` para gatilhos de visibilidade.
- **Rationale**: O PRD exige animações sem perda de FPS (sem jank) e gatilhos de entrada no viewport para contadores de métricas. O Framer Motion provê uma API declarativa otimizada e o Intersection Observer minimiza custos computacionais ao observar a posição de scroll da janela de forma nativa.
- **Alternatives considered**: Animações via CSS nativo (`@keyframes` e `transition`), o que poderia tornar a lógica de orquestração de scroll excessivamente complexa e acoplada.

## 4. Gerenciamento de Formulário: react-hook-form + emailjs-com
- **Decision**: Validar campos no cliente com `react-hook-form` e enviar via `emailjs-com`.
- **Rationale**: `react-hook-form` foca em controle não-controlado (uncontrolled components), limitando as re-renderizações do React e melhorando a performance ao digitar (micro-interações imediatas < 100ms). EmailJS simplifica drasticamente a arquitetura por não exigir a criação de um backend/função serverless apenas para um webhook simples de envio de email.
- **Alternatives considered**: Formik (sofre com mais re-renders na digitação); Integração backend própria via AWS API Gateway + Lambda (gera complexidade desnecessária para a v1.0).
