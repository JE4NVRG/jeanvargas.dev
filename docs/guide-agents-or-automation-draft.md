# Guia editorial: agente de IA ou automação?

Estado: rascunho original para revisão e publicação futura. Não é uma página pública nem um relato de resultado de cliente. O exemplo abaixo é ilustrativo.

## PT-BR

# Quando usar um agente de IA e quando uma automação simples resolve

Você não precisa começar escolhendo uma ferramenta de IA. Comece por uma tarefa que acontece de verdade: de onde ela chega, quais informações usa, o que precisa entregar e quem confere o resultado.

Se a tarefa pode ser descrita por regras estáveis, uma integração ou automação convencional costuma ser o primeiro caminho a avaliar. Um agente entra na conversa quando existe interpretação de linguagem, consulta a fontes diferentes ou escolha entre etapas, sempre dentro de um objetivo definido.

### Um mesmo processo, duas soluções possíveis

Imagine uma equipe que recebe pedidos de suporte por formulário. Este é um exemplo ilustrativo, não um case com economia medida.

Se o formulário já informa o produto, a categoria e a urgência, uma regra pode encaminhar cada pedido para a fila correta. Não há necessidade de um modelo de linguagem para comparar campos bem definidos.

Se o pedido chega como texto livre, pode ser útil avaliar IA para sugerir uma classificação e preparar um rascunho de resposta com base na documentação autorizada. A pessoa responsável revisa antes do envio. Se for necessário consultar o cadastro em uma ferramenta e buscar instruções em outra, um agente com acesso restrito pode coordenar essas etapas.

O objetivo continua sendo tratar o pedido corretamente. Usar um agente não torna o processo automaticamente mais barato, rápido ou confiável. Isso precisa ser medido no seu contexto.

### O que precisa ser combinado antes da implantação

- A tarefa incluída e as situações em que o sistema deve parar.
- As ferramentas e os dados que podem ser acessados.
- Quem aprova ações externas e como exceções são tratadas.
- Onde a aplicação roda e quais provedores recebem dados.
- Custos de hospedagem, modelos e serviços de terceiros.
- Quem recebe a documentação, revoga acessos e faz manutenção.

Hospedagem privada e modelo local são escolhas diferentes. Um agente em uma VPS pode usar um provedor externo de IA; esse fluxo precisa estar claro antes de conectar documentos ou contas.

### Comece com um teste pequeno

Escolha exemplos representativos, incluindo casos incompletos e exceções. Defina o que conta como resultado correto e o que exige revisão. Compare uma solução simples com a proposta de agente e registre erros, tempo de revisão e consumo real, sem extrapolar um teste curto para promessas anuais.

Na JE4NDEV, o [Hermes Agentes](/pt/projects/hermes-agentes) é apresentado como laboratório próprio, não como implantação em cliente. Ele ajuda a mostrar o tipo de configuração e de controle envolvido. Os detalhes de cada trabalho dependem do escopo.

**Próximo passo:** descreva a tarefa, as ferramentas usadas hoje e onde o processo trava. Veja [automações e integrações](/pt/services/automacoes-ia) ou [configuração de agentes de IA](/pt/services/agentes-ia-privados) para comparar os caminhos.

---

## EN

# When to use an AI agent and when a simple automation is enough

You do not need to start by choosing an AI tool. Start with a real task: where it comes from, what information it uses, what it must deliver and who checks the result.

If stable rules can describe the task, a conventional integration or automation is usually the first option to evaluate. An agent becomes relevant when the task involves interpreting language, consulting different sources or choosing between steps, always within a defined goal.

### One workflow, two possible solutions

Imagine a team receiving support requests through a form. This is an illustrative example, not a customer case with measured savings.

If the form already provides the product, category and urgency, a rule can route each request to the right queue. A language model is not needed to compare well-defined fields.

If requests arrive as free text, AI may be worth evaluating to suggest a category and draft a response from authorized documentation. A responsible person reviews it before sending. When the workflow also needs a customer lookup in one tool and instructions from another, an agent with restricted access can coordinate those steps.

The goal is still to handle the request correctly. Using an agent does not automatically make the process cheaper, faster or more reliable. Those outcomes need to be measured in your context.

### What to agree before deployment

- The included task and conditions that require stopping.
- The tools and data the system may access.
- Who approves external actions and handles exceptions.
- Where the application runs and which providers receive data.
- Hosting, model usage and third-party service costs.
- Who receives documentation, revokes access and maintains the system.

Private hosting and a local model are different choices. An agent on a VPS can still use an external AI provider. Make that data flow clear before connecting documents or accounts.

### Start with a small evaluation

Choose representative examples, including incomplete inputs and exceptions. Define a correct result and the conditions requiring review. Compare a simple solution with the proposed agent, recording errors, review time and actual usage. Do not turn a short evaluation into annual performance promises.

JE4NDEV presents [Hermes Agentes](/en/projects/hermes-agentes) as an in-house laboratory, not a customer deployment. It illustrates the configuration and controls involved. Each engagement still depends on its agreed scope.

**Next step:** describe the task, the tools you use today and where the workflow gets stuck. Compare [automation and integrations](/en/services/ai-automation) with [AI agent setup](/en/services/private-ai-agents).
