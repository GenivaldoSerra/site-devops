# Data Model: devops-landing-page

## Entities

### Lead de Contato (`ContactLead`)

Representa o usuário visitante que enviou uma mensagem de contato com o intuito de negociar ou tirar dúvidas sobre os serviços oferecidos. Esta entidade é estritamente transiente do lado do cliente e encapsulada na requisição final para o serviço de e-mail (EmailJS).

**Fields:**

| Campo | Tipo | Requerido | Descrição / Validação |
|-------|------|-----------|-----------------------|
| `name` | String | Sim | Nome completo do remetente. Deve conter pelo menos 2 caracteres. |
| `email` | String | Sim | Endereço de e-mail de resposta. Deve passar por validação padrão de Regex para e-mail. |
| `company` | String | Não | Nome da empresa que o remetente representa. |
| `services` | Array[String] | Não | Lista dos serviços selecionados no formulário de opções. Ex: `["Cloud AWS", "Kubernetes"]`. |
| `message` | String | Sim | Texto do corpo da mensagem descrevendo a solicitação. Deve conter pelo menos 10 caracteres. |

**State Transitions (UI Form Level):**
1. `DRAFT`: O usuário está preenchendo o formulário.
2. `VALIDATING`: O formulário aciona o gatilho de validação (ao desfocar os campos ou tentar submeter).
3. `SUBMITTING`: Dados validados com sucesso; o formulário está bloqueado e em estado de loading enquanto a requisição HTTP está em andamento.
4. `SUCCESS`: O e-mail foi disparado com sucesso e uma mensagem amigável substitui os campos do formulário.
5. `ERROR`: Ocorreu uma falha no envio. Os campos permanecem intactos, e uma mensagem de falha é exibida solicitando nova tentativa.
