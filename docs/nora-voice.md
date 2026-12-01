# Voz opcional da Nora em inglês

## Estado — prévia local validada em 01/10/2026

Implementação e teste real concluídos na candidata local; sem commit, push ou publicação nesta frente. Build `mhI0C63F1b5ava1w6dhsR`, checkout existente `main` sobre `c46e67c`, prévia `http://127.0.0.1:3188/en?qa=1`. O runner existente pode habilitar a voz com `PORTFOLIO_REVIEW_VOICE=1`, resolvendo a configuração privada autorizada somente em memória. Sheets e Telegram permaneceram desativados no teste.

Gate completo: 314 testes aprovados e um teste exclusivo de Unix ignorado no Windows; lint, tipos e auditoria sem erros bloqueadores. Depois da correção do player, sete testes finais, lint dos arquivos alterados e novo build passaram. A jornada EN real retornou MP3 HTTP 200 (71856 bytes), reproduziu, parou e repetiu pelo cache com apenas uma geração. A tela de 390×844 não teve overflow; PT manteve texto sem controles de voz. Evidência agregada e hashes de fonte: `F:/JE4NDEV-QA/portfolio-readiness/nora-voice/runtime-check.json`.

O primeiro teste identificou `fetch` nativo chamado com um receptor incompatível no player, antes de qualquer requisição de áudio. Corrigido com chamada sem vínculo e wrapper de navegador; teste de regressão e reprodução real aprovados. A chave não foi impressa nem escrita em arquivos do repositório. A produção mantém sua revisão vigente até um corte de publicação autorizado.

A resposta EN pode oferecer **Listen**. O áudio só é solicitado quando o visitante escolhe ouvir; nesse momento, o texto exato dessa resposta é enviado à Deepgram. A resposta pode conter informações compartilhadas na conversa. O histórico, o briefing e os dados de cadastro não são acrescentados à solicitação de voz. PT continua como texto, sem ticket de voz.

O backend usa [Flux TTS REST `/v2/speak`](https://developers.deepgram.com/docs/flux-tts/batch), com a [voz Hannah `flux-hannah-en`](https://developers.deepgram.com/docs/flux-tts/voices), MP3 e `mip_opt_out=true`. URL, voz e formato são fixados no servidor. A chave `DEEPGRAM_API_KEY` nunca vai para o navegador.

## Configuração

Ative `NORA_VOICE_ENABLED=1` e configure `DEEPGRAM_API_KEY` no ambiente privado do servidor. A voz reutiliza origem, prova de proxy, sessão, CSRF, salt e diretório durável existentes da Nora. O diretório deve ser absoluto, privado e fora do checkout e de `public/`. Não configure a chave em variáveis `NEXT_PUBLIC_*`.

`NORA_VOICE_GLOBAL_DAILY_CHARS` tem padrão **0**, sem teto global diário; um valor positivo explícito ativa esse limite. `NORA_VOICE_SESSION_DAILY_CHARS` tem padrão **40000** caracteres por sessão e dia UTC, com mínimo de 1800. São controles independentes da quota de mensagens. Há até duas sínteses simultâneas por diretório compartilhado; processos em diretórios diferentes não compartilham esses controles.

## Contrato e controles

Somente uma resposta EN de chat que passou pelos controles existentes de ingresso, sessão, cadastro, CSRF e proteção antispam pode receber `speechTicket`. O ticket é assinado com HMAC e uma chave derivada do salt, com domínio de uso exclusivo para voz. Vincula sessão, resposta exata e validade de dez minutos. Textos acima de 1800 caracteres ou 4096 bytes UTF-8 não recebem ticket; nunca são cortados para voz. O ticket contém a resposta codificada, sem criptografia, e deve permanecer apenas no estado temporário do cliente, fora do histórico enviado ao modelo.

`POST /api/concierge/speech` aceita exclusivamente `{"ticket":"..."}` e exige a mesma origem, ingresso confiável, sessão vigente e CSRF. O navegador não pode enviar texto, voz ou modelo arbitrários. O endpoint consulta a sessão sem consumir mensagens de chat. O áudio retorna como `audio/mpeg`, com `Cache-Control: private, no-store`; a interface pode guardar temporariamente o blob para reproduzir de novo.

Um registro atômico compartilhado reserva a tentativa **antes** de chamar a Deepgram. O mesmo ticket não gera áudio uma segunda vez, mesmo se a chamada falhar, expirar ou perder a conexão. Não há retry automático do provedor. Rejeições por concorrência ou quota ocorrem antes de reservar a tentativa. O prazo total do provedor é de vinte segundos, com até 1 MiB de áudio; o corpo recebido do navegador é limitado a 8 KiB e cinco segundos.

O arquivo `nora-speech-state.json` mantém somente IDs opacos, prazo, estado da tentativa e contadores de caracteres; não guarda resposta, áudio, chave ou ticket. Contadores de sessão são renovados por dia UTC, tentativas vencidas são removidas no próximo acesso e cada tabela tem limite técnico de 10000 entradas. Arquivo excessivo ou inválido, falha de persistência e lock inacessível fecham o acesso ao provedor. O lock não é removido automaticamente por idade: um lock deixado por queda do processo exige diagnóstico pelo responsável.

Erros públicos incluem `speech_unavailable` (503), `speech_invalid` (403), `speech_expired` (401), `speech_consumed` (409), `speech_busy`/`speech_limited` (429), `speech_failed` (502) e `speech_timeout` (504), além dos controles existentes de sessão/CSRF. Nenhum corpo de erro do provedor é devolvido ou registrado. Testes unitários usam respostas sintéticas; a jornada real descrita acima fez uma geração Deepgram. A rejeição explícita `speech_busy` ocorre antes de reservar a tentativa e permite ao visitante tentar ouvir novamente; resultados incertos não são repetidos automaticamente.
