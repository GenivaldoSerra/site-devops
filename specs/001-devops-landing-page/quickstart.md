# Quickstart & Validation Guide: devops-landing-page

Este guia foca na inicialização do projeto e na validação dos fluxos principais da aplicação (Landing Page DevOps & SRE).

## 1. Setup do Ambiente

Certifique-se de estar usando o Node.js 20+ no seu terminal.

1. **Instalar dependências**:
   ```bash
   npm install
   ```
2. **Configurar Variáveis de Ambiente**:
   Crie um arquivo `.env.local` na raiz contendo as chaves do EmailJS:
   ```env
   VITE_EMAILJS_SERVICE_ID=seu_service_id
   VITE_EMAILJS_TEMPLATE_ID=seu_template_id
   VITE_EMAILJS_PUBLIC_KEY=sua_public_key
   ```
3. **Rodar o servidor local**:
   ```bash
   npm run dev
   ```
   *Abra `http://localhost:5173` no navegador.*

## 2. Validação End-to-End (Scenarios)

### Validação Visual (Responsividade & Animações)
1. **Navegação**: Ao dar o primeiro scroll na página, confirme se o Header se torna opaco (com efeito de blur) e trava no topo.
2. **Responsividade Mobile**: Simule uma tela móvel (ex: iPhone 12/390px) no DevTools. Verifique se o menu "hamburger" abre corretamente e a navegação funciona.
3. **Animações (Intersection Observer)**: Role lentamente até a seção de Métricas ("Metrics"). Verifique se os números saltam de 0 até seus valores finais apenas quando a seção entra em visibilidade.

### Validação do Fluxo de E-mail (EmailJS)
1. Role até a seção do formulário de contato.
2. **Cenário de Erro**: Tente clicar em "Enviar" com o formulário em branco.
   - *Sucesso*: Avisos em vermelho nas bordas dos campos indicam obrigatoriedade. O form não recarrega a página.
3. **Cenário de Sucesso**: Preencha nome válido, e-mail correto (ex: `teste@example.com`) e mensagem completa.
   - Clique em enviar.
   - *Sucesso*: O botão indica estado de carregamento e fica desabilitado. Após ~1-2 segundos, uma mensagem de sucesso substitui os campos confirmando o envio. Confirme se o painel do EmailJS interceptou a requisição com o schema `specs/001-devops-landing-page/contracts/email-payload.json`.

## 3. Auditoria de Qualidade e Performance
Para garantir que atingimos os **90+ no Lighthouse**, rode o processo de build estático e avalie:

```bash
npm run build
npm run preview
```
No painel do Lighthouse no navegador, dispare a verificação para versão "Mobile" e "Desktop". Verifique os 4 pilares:
- Performance (Alvo >= 90)
- Accessibility (Alvo >= 90)
- Best Practices (Alvo >= 90)
- SEO (Alvo >= 90)
