# Nora — cadastro e proteção, candidata local de 2026-10-01

## Estado vigente

Publicado em 2026-10-01: [jornada pública, build, relay e comprovantes](nora-sheets-memory.md). Chaves reais ativadas, inferência pública e Google Sheets verificados. Versão Linux vigente: `6OpANfmXtFQY8J_1IlOi3`; 291 testes passaram. O restante desta nota preserva o histórico da prévia e seus aceites anteriores.

## Histórico anterior à publicação

Decisão de Jean: conhecer a demanda sem acrescentar teto financeiro; pedir nome e WhatsApp antes da conversa e apresentar Nora como demonstração de um assistente que podemos construir para sites, apps e rotinas pessoais ou empresariais. Cadastro, marketing, memória e pedido de orçamento são escolhas distintas.

## Estado atual

- Checkout existente `F:/jeanvargas.dev`, branch `main`, base `c1b56cdc3a8d8468656d13b2bfea640bb60c0f61`; trabalho local anterior preservado. Esta candidata ainda não foi publicada.
- O servidor exige perfil cadastrado com nome e WhatsApp antes de admitir a inferência. O telefone tem validação de formato internacional, sem comprovação de titularidade. Apenas o nome do cadastro é incorporado ao contexto do modelo; ele é marcado como referência não confiável.
- `nora_demo` e `assistant_project` ficam distintos no registro. Demonstração não é pedido de proposta. Nome/WhatsApp exigem autorização explícita e não ativam memória ou marketing.
- Recibos são idempotentes por UUID, conteúdo e cliente. Um recibo salvo pode ser consultado sem reutilizar o token Turnstile; confirmação de registro e abertura da conversa têm recuperação separada.
- Modelo vivo verificado: DeepSeek V4.1 Flash via OpenCode Go, serviço dedicado `je4ndev-portfolio-agent.service`. A candidata envia `model_options.reasoning_effort: medium`; a configuração global do runtime permanece `low`. Ferramentas e memória interna do operador continuam desabilitadas.

## Controles de acesso e uso

- Turnstile validado no servidor, com ação `nora_chat`, hostname esperado, token limitado e prazo de validação. Novas mensagens e cadastros exigem verificação; produção pública falha fechada sem o par de chaves.
- Tentativas de validação: 20/min por identificador derivado do IP, persistidas separadamente. A validação não ocupa os dois slots de inferência e não segura o lock global de leads durante a chamada externa.
- Padrões atuais: 300 turnos por sessão/dia, 3.000 inferências globais/dia, 8/min por cliente e 2 inferências simultâneas. São limites contra abuso, não teto financeiro. Os limites antigos nas notas históricas não descrevem esta candidata.
- Demonstrações têm contador separado (3.000/dia) dos pedidos comerciais (50/dia); permanece o controle de 5 novos registros por cliente/dia. Não há cobrança, proposta ou mensagem de WhatsApp automática.
- Widget Cloudflare `JE4NDEV Nora` criado para `je4ndev.com`, Managed, sem pre-clearance. Não houve rotação nem ativação na produção.
- Prévia usa exclusivamente as chaves oficiais de teste, liberadas apenas com modo de teste explícito e origem loopback. Nenhum segredo real do Turnstile foi colocado no repositório ou no cliente.

## Limites reais e evidência

- O runtime instalado ignora o `max_tokens` do corpo HTTP. Portanto o valor pedido pela ponte não garante um teto de tokens de saída. Timeout e tamanho máximo da resposta continuam aplicados; não se promete um bloqueio financeiro do provedor.
- Comparação real com 3 situações idênticas em `low` e `medium`: 6 respostas HTTP 200. Medianas observadas 8,286 s e 9,495 s, respectivamente. Ambos responderam bem; isso não demonstra superioridade geral ou SLA.
- Gate final: 264 testes aprovados, lint e TypeScript aprovados. Auditoria de projetos sem erro bloqueante; aviso existente de dimensão da imagem MepMail preservado.
- Build final aprovado: `QG-JgdLSnWNQQ23YmhZdv`, incluindo a data atual da política de privacidade. Entrada local retornou HTTP 200; `_buildManifest.js` servido coincide com o local (SHA256 `9476e0afd3f9da68a64e6ec58631191fd3eaca62c9f5a377e7517fe9a89e59ea`). O bundle da Nora `/_next/static/chunks/155dvijd--4-g.js` também coincide byte a byte com o artefato local (SHA256 `f029c99d2fb6e8a6cdb38daad87cd8661792f7cde8abce31dbdc11e674db19c0`).
- Navegador: cadastro PT/EN, validação de campos vazios, preservação ao fechar/reabrir e telas de 390/320 px verificados. Cadastro sintético resultou em 1 demonstração, 0 pedidos comerciais e saudação com nome; duas respostas reais sobre assistente em site/app e estudos pessoais confirmadas. Memória permaneceu desativada. Ao encerrar, apenas o perfil fictício criado nesta revisão foi removido da sessão, preservando uso, memória e recibo de evidência; o formulário fica disponível para Jean avaliar.
- Evidências locais: `C:/Users/jeanc/.codex/visualizations/2026/10/01/01a0f4e3-a40d-7621-9840-e1edce6e639e/nora-review/` (`gate-onboarding.log`, `onboarding-tests.log`, `quality-comparison.json`).
- Runner existente `F:/JE4NDEV-QA/portfolio-readiness/run-local-review.py`: entrada 3188, Next interno 3187 e túnel 18658. Cadastros sintéticos usam pasta privada `nora-demo-local`; notificador permanece desligado. Não há envio real de Telegram ou WhatsApp nesta validação.
- Verificador de ACL do helper passou após carregar explicitamente o módulo de segurança do Windows PowerShell 5. A pasta nova já tinha ACL correta; nenhuma permissão de pasta legada foi removida. Runner ativo: PID 21892; filhos Next 38992 e SSH 41280, todos em loopback. Os helpers temporários de diagnóstico e limpeza foram removidos.

## Próximo gate público

Aceite visual da candidata, configuração privada das chaves reais no servidor e autorização de publicação. Depois verificar revisão servida, cadastro, Turnstile e jornada pelo ingresso público. A entrega de notificações permanece um gate separado, sem confundir recibo salvo com mensagem entregue ou atendimento realizado.
