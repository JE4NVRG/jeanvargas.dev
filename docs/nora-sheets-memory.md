# Nora: contatos, resumo e memória

## Atualização do GitHub em produção — 2026-10-01

Após Jean apontar a ausência do perfil, o portfólio voltou a oferecer GitHub no cabeçalho de desktop e celular, na seção Sobre e no rodapé, apontando para `https://github.com/JE4NVRG`. Runtime público atual: `b4oa7c0Yzb0yguoMwZ5YP`; fonte SHA256 `d3cdc40c5d3d45da17791568df5fb84ec47ceaa4da60247112abf7a760d809cf`. Gate local Linux com 291 testes aprovados, lint/typecheck/auditoria/build e smoke do artefato. Links e menu conferidos em 320, 768 e 1280 px, português e inglês; clique público abre o perfil em nova aba. HTML sem query confirma a revisão; dois CSS públicos coincidem com o artefato. Recibo: `F:/JE4NDEV-QA/portfolio-readiness/github-public-served-sha.json`.

Somente navegação alterada; a jornada real da Nora abaixo pertence à revisão anterior, preservada como rollback válido `6OpANfmXtFQY8J_1IlOi3`. Configuração, dados, modelo e permissões permaneceram iguais. Não houve novos cadastros ou chamadas ao modelo nesta atualização.

## Produção — 2026-10-01

Jean autorizou a publicação. Site verificado em https://je4ndev.com/pt, runtime Linux `6OpANfmXtFQY8J_1IlOi3`. Fonte SHA256: `ed7526150d59ffa6a232ef8440998e39e355f0149bd8dd2b607c8b7292870b71`. Gate Linux: 291 testes aprovados, zero falhas/skip; lint, typecheck, auditoria, build e smoke do artefato aprovados. CSS servido pelo HTTPS público coincide com o artefato; recibo `F:/JE4NDEV-QA/portfolio-readiness/public-served-sha.json`.

A jornada pública confirmou cadastro com Turnstile real, resposta do modelo e atualização do mesmo contato na planilha com resumo, escopo e restrição de pagamentos. A fila confirmou `synced`. O job periódico existente sincroniza a planilha a cada 60 segundos antes do notificador; ambos os timers estão ativos e o agente dedicado está habilitado no boot. Relay versão 3. Planilha privada com Visão geral, Contatos e Guia, indicadores, filtros, status e altura automática para resumos. L/M permanecem manuais.

A primeira tentativa revelou JSON completo com quebras de linha literais dentro de `reply`. A correção escapa somente LF/CR/TAB dentro das strings, preservando a rejeição de envelopes truncados, grounding e consentimento. Modelo/esforço mantidos: DeepSeek V4.1 Flash via OpenCode Go, `medium` solicitado pela ponte. Ferramentas e memória interna do operador continuam desligadas; a memória opcional do visitante usa número mais código pessoal.

Os contatos sintéticos foram arquivados em pasta privada, fora da fila, e retirados da planilha; quotas preservadas, sem avisos de QA por Telegram ou envio de WhatsApp. Segredos continuam fora do checkout. Uploads próprios e container de smoke foram removidos; produção, estado e cache reutilizável preservados.

Rollback anterior à publicação: release `dhz43AKalUFIm7gXkoqPm` e configuração em `/home/jean/.local/share/je4ndev-portfolio/config-rollback/Vxp2WJR3vfBzKpTnUL4Q2/`. A release intermediária `Vxp2WJR3vfBzKpTnUL4Q2` foi preservada, com o problema de formatação descrito acima. Não usar o script antigo que constrói na VPS. Recibo final: `F:/JE4NDEV-QA/portfolio-readiness/nora-production-final.json`.

## Ajuste visual e cinco simulações — 2026-10-01

Após feedback de Jean, a aba Contatos ficou com zero colunas congeladas: a divisória vertical foi removida, mantendo quatro linhas de cabeçalho congeladas, campos técnicos ocultos e o contrato A:R do relay. A planilha foi conferida no render nativo.

Cinco perfis fictícios fizeram duas mensagens cada contra a API local da mesma fonte publicada e o modelo real, usando o túnel existente. Não houve escrita de exemplos na planilha de clientes ou Telegram. Dez respostas sem fallback; mediana 11,7 s, mínimo 7,9 s e máximo 22,5 s nesta amostra. Com três requisições simultâneas no mesmo estado de admissão, duas passaram e uma recebeu busy em 194 ms; a rejeitada passou após nova tentativa. Isso não é um teste de carga público.

Configuração viva: duas inferências simultâneas, sem fila de espera de conversa; 300 turnos/dia por sessão e também por IP compartilhado, 3.000 globais/dia e 8/min por IP. Todos esses limites permanecem vigentes. Antes de uma campanha com picos, recomenda-se espera visível em fila curta e aumento gradual da concorrência com medição. O diagnóstico do cliente indeciso e a captura de dados ainda desconhecidos podem ser refinados. Evidência: `F:/JE4NDEV-QA/portfolio-readiness/nora-client-simulations.md` e `.json`. Fixtures locais próprias removidas; produção e quotas reais preservadas.

## Histórico da candidata local (anterior à publicação)

Planilha privada de Jean: [JE4NDEV — Contatos da Nora](https://docs.google.com/spreadsheets/d/1I3Vs-_DhMFa0j8gPEvOet1Xd9gpvg07WbI1L_W4wYfk/edit).
Contatos usa A4:R4 como cabeçalho e A5:R10004 para registros. L/M são campos manuais; O guarda o ID único. Os contatos fictícios usados na validação foram removidos ao concluir os testes.

Em 2026-10-01, o projeto Google Apps Script “Nora Contatos” foi implantado como Web App, versão 1, após o proprietário salvar a chave e concluir a autorização Google. A alimentação automática está ativa e foi verificada na prévia local. O site público permanece sem alteração.

A candidata local `enQl7mJCh0FsqAIyWA96R` passou no build, lint direcionado e typecheck. Após ampliar o prazo do relay para 12 segundos, os testes de sincronização e conversa registraram 18 aprovações, nenhuma falha e um teste de permissões Unix inaplicável no Windows. A suíte anterior teve 288 aprovações e o audit anterior teve zero bloqueios, com o aviso existente sobre a imagem MepMail. As verificações anteriores de memória, controles PT/EN e telas de 320/390 px continuam aplicáveis: o chunk do cliente não mudou e seu SHA256 corresponde aos bytes servidos.

Na candidata final, um cadastro pela interface e uma resposta real da Nora atualizaram o mesmo contato na planilha, com resumo, objetivo e restrições; a fila confirmou a entrega. O teste direto do relay também confirmou preservação de campos manuais e rejeição de revisão antiga. Os registros fictícios foram retirados da planilha e dos arquivos privados da prévia, preservando quotas e os dados anteriores. Apenas a sessão de navegador de QA foi renovada. A Nora inicia fechada e o notificador Telegram permanece desligado.

O cadastro é persistido antes de liberar o chat. Uma demonstração continua classificada como demonstração, sem indicar pedido de orçamento ou contratação. Cada resposta aceita pode atualizar um resumo compacto, as necessidades e as dúvidas no registro canônico. O resumo identifica a orientação da Nora como algo a confirmar; não equivale a proposta aceita. Não há segunda chamada de modelo nem cópia automática da transcrição completa para Sheets.

O resumo de atendimento depende da autorização do cadastro, não da memória opcional. O WhatsApp não entra no contexto do modelo. O Google recebe contato e resumo para organização interna; o aviso Telegram continua um canal separado. O ambiente local mantém o notificador Telegram desligado.

## Alimentação da planilha

`integrations/nora-sheets/Code.gs` é um relay de escrita executado na conta do proprietário. Script Properties: `NORA_SPREADSHEET_ID` aponta para a planilha acima e `NORA_SECRET` guarda uma chave compartilhada. O backend lê a chave de um arquivo privado fora do checkout via `PORTFOLIO_LEADS_SHEETS_SECRET_FILE`; a URL publicada vai em `PORTFOLIO_LEADS_SHEETS_WEBHOOK_URL`. Não reutilizar credenciais da conexão Codex/Google.

O endpoint valida HMAC, prazo da requisição e formato; escreve somente na planilha fixa, sem oferecer leitura. O ID impede duplicações e revisões antigas não substituem atualizações novas. Valores de texto são protegidos contra fórmulas; L/M são preservados. A planilha continua privada. A publicação e a autorização Google precisam estar concluídas antes de afirmar que a alimentação está ativa.

Rotas de cadastro e chat usam `after()` para tentar um item após a resposta. A fila persistida conserva falhas para nova tentativa; revisões são agrupadas por contato. `npm run sync:leads` processa um item por execução e serve para um scheduler supervisionado no ambiente existente. Configurar esse scheduler junto da publicação; uma requisição isolada sem tráfego posterior não garante retry periódico. Sem configuração, nenhuma requisição externa é feita.

O relay tem prazo de 12 segundos porque o Google pode concluir a escrita antes de devolver o recibo. As tentativas acontecem após a resposta HTTP; a revisão persistida permite repetir uma tentativa sem duplicar o contato.

Na prévia existente, `F:/JE4NDEV-QA/portfolio-readiness/run-local-review.py` executa a fila a cada 60 segundos quando iniciado com `PORTFOLIO_REVIEW_SHEETS=1`. Esse modo usa os arquivos privados `nora-sheets-private/preview-leads` e `nora-sheets-private/preview-quota`, preservando os arquivos anteriores sem enviar seu histórico de testes. A URL e o caminho da chave também estão no `.env.local` ignorado pelo Git; a chave permanece fora do checkout. A ativação local não configura o scheduler nem publica o site de produção.

O aviso Telegram usa o resumo disponível no momento do envio. Atualizações posteriores ficam na planilha e não implicam um novo aviso automático. Notificação entregue não significa atendimento realizado.

## Memória recuperável

A memória permanece desligada até consentimento explícito. Número do cadastro mais código pessoal aleatório permitem retomar fatos em outro navegador; o número sozinho nunca é uma credencial. O código é entregue uma vez e só sua derivação criptográfica fica no servidor. Não há envio automático de SMS/WhatsApp nem verificação de titularidade do número.

Memória e fila de contatos são registros separados. Apagar fatos não exclui automaticamente a planilha, Telegram, registros do provedor ou backups; a política de privacidade explica o canal de solicitação. Quotas e vínculo do cadastro não são reiniciados pela recuperação da memória.

## Operação

Monitorar falhas genéricas `nora_brief_persistence_failed` sem incluir contatos ou conteúdo em logs técnicos. Uma falha de armazenamento de resumo preserva a resposta do modelo, mas exige correção operacional; o cadastro original já salvo continua separado. A retenção conserva itens com sincronização Sheets pendente e usa a última atualização do atendimento para os registros confirmados.

Não publicar a candidata local por consequência de preparar a planilha. Antes da publicação do produto, reutilizar ambiente/checkout, validar a configuração real de Turnstile, relay e notificador, verificar revisão servida e jornada conforme o padrão de entrega do projeto.
