---
description: "Task list for feature implementation"
---

# Tasks: devops-landing-page

**Input**: Design documents from `/specs/001-devops-landing-page/`

**Prerequisites**: plan.md, spec.md, data-model.md, contracts/email-payload.json, research.md, quickstart.md

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Initialize React project with Vite (JavaScript/SWC) in repository root `.`
- [ ] T002 [P] Install dependencies (Tailwind CSS, Framer Motion, react-intersection-observer, react-hook-form, emailjs-com) via `npm install`
- [ ] T003 [P] Configure Tailwind CSS and add design tokens (colors, fonts) in `tailwind.config.js`
- [ ] T004 Create project directory structure inside `src/` (components, hooks, data, styles, icons)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure and general UI layouts that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T005 Set up Global Styles and base font families (JetBrains Mono, IBM Plex Sans) in `src/styles/globals.css` and `src/styles/variables.css`
- [ ] T006 [P] Create general layout components: Header (with glassmorphism scroll logic), Footer, and LayoutWrapper in `src/components/layout/`
- [ ] T007 [P] Create generic reusable UI components: Button, Card, Badge, SectionTitle in `src/components/ui/`
- [ ] T008 [P] Populate static data variables for the page (services, techStack, metrics, cases) in `src/data/`

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Navegação e Seção Hero com Terminal Animado (Priority: P1) 🎯 MVP

**Goal**: Estabelecer primeira impressão com Hero section, navbar com navegação âncora e animação de terminal com typewriter.

**Independent Test**: Rolar a página para validar header glassmorphism e validar o terminal simulado digitando os comandos em loop automático.

### Implementation for User Story 1

- [ ] T009 [P] [US1] Implement custom hook `useTypewriter` in `src/hooks/useTypewriter.js`
- [ ] T010 [P] [US1] Create Terminal UI component with typewriter effect in `src/components/ui/Terminal.jsx`
- [ ] T011 [US1] Implement Hero section component (using Terminal and layout) in `src/components/sections/Hero.jsx`
- [ ] T012 [US1] Integrate Hero section and Header into main page layout in `src/App.jsx`

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently (MVP)

---

## Phase 4: User Story 2 - Apresentação dos Serviços Principais e Tech Radar (Priority: P2)

**Goal**: Mostrar cards de serviços com hover effects avançados, contadores animados quando visíveis e logotipos das tecnologias agrupados.

**Independent Test**: Hover states devem exibir bordas glow nos cards e tooltips no TechStack. O Intersection Observer deve ativar o número crescente na métricas.

### Implementation for User Story 2

- [ ] T013 [P] [US2] Implement custom hook `useCounterAnimation` integrated with `react-intersection-observer` in `src/hooks/useCounterAnimation.js`
- [ ] T014 [P] [US2] Create Services section component (using Card, tags and services static data) in `src/components/sections/Services.jsx`
- [ ] T015 [P] [US2] Create Metrics section component (using useCounterAnimation hook and metrics data) in `src/components/sections/Metrics.jsx`
- [ ] T016 [P] [US2] Create TechStack and TechIcons section components in `src/components/sections/TechStack.jsx` and `src/components/icons/TechIcons.jsx`
- [ ] T017 [US2] Integrate Services, Metrics, and TechStack sections sequentially into `src/App.jsx`

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Formulário de Contato e Integração de E-mail (Priority: P3)

**Goal**: Implementar captação de leads com validação robusta cliente-side e integração com EmailJS.

**Independent Test**: Submit validation deve checar formato do e-mail. Loading states ativos durante request. Success message aparente após integração usando o payload esperado.

### Implementation for User Story 3

- [x] T018 [P] [US3] Create Contact form section utilizing `react-hook-form` and configuring `emailjs-com` connection (using `contracts/email-payload.json` schema) in `src/components/sections/Contact.jsx`
- [x] T019 [P] [US3] Create Cases and Process sections (timeline) components in `src/components/sections/Cases.jsx` and `src/components/sections/Process.jsx`
- [x] T020 [US3] Integrate Contact, Cases, and Process sections into `src/App.jsx`

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements and validation that affect multiple user stories

- [ ] T021 [P] Clean up unused code and test production build `npm run build`
- [ ] T022 Run Lighthouse audits locally on preview build to ensure >= 90 score on all 4 pillars
- [ ] T023 Perform manual End-to-End validation checks scenarios defined in `specs/001-devops-landing-page/quickstart.md` (responsiveness, animation jank)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel
- Hooks, UI components, and static data creation can be parallelized before feature composition

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo se pronto

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Cada estória adiciona valor à Landing Page de forma incremental
