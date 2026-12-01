# JE4NDEV — experiência imersiva, candidata local

Revisão de 01/10/2026. Jean rejeitou o filme lateral da marca e pediu uma experiência com profundidade, reação e movimento comparável às referências abaixo. A identidade plana JE4NDEV aprovada foi preservada.

## Referências observadas

- https://x.com/himanshubuildss/status/2104852202682728856 — personagem e cena reagem ao cursor. Aproveitamos a relação entre cursor e ambiente, sem animais ou assets do autor.
- https://x.com/DesignByMoein/status/2101377006210560446 — montagem de diferentes explorações de landing pages; observadas cenas de portal, globo, espaço e cubo. Texto e mundo tridimensional formam uma composição, sem inferir o código usado pelo autor.
- https://x.com/aether_uiux/status/2098657183487693104 — ambiente com plantas e computador, profundidade e título central integrado à cena.

Capturas da pesquisa e revisão: `C:/Users/jeanc/.codex/visualizations/2026/10/01/01a0f4e3-a40d-7621-9840-e1edce6e639e/motion-v2/`.

## Cena original no Google Flow

- Projeto: https://flow.google.com/project/18f86c30-f04c-4bd4-9c70-6046df32e039
- Nome: JE4NDEV — Experiência imersiva.
- Uma geração, Veo 3.1 Quality, 8 segundos, 720p, 16:9. Sem outra tentativa ou compra.
- Consumo real: **100 créditos do plano**, saldo de **250 para 150**.
- Erro de conferência: a indicação de custo exibiu 10 créditos, mas a família selecionada era Quality. O executor não resolveu a divergência antes de enviar e informou o erro a Jean. A indicação inicial de 10 não deve ser usada como custo desta geração.
- Original baixado pela prévia do próprio arquivo exportado: `C:/Users/jeanc/Downloads/e2834c48-a7c8-4bb1-ab63-ba5c125ecd25.mp4`, 8.124.129 bytes, H.264 1280 × 720 a 24 fps, com faixa AAC.
- A cena gerada aproxima a câmera e não retorna ao primeiro quadro. A versão web concatena o movimento e seu retorno invertido para evitar o salto da repetição, remove o áudio e usa H.264 com faststart. Não houve nova geração para corrigir o loop.
- Assets web: `public/media/je4ndev/idea-space-v2.mp4` (16 segundos, 3.212.971 bytes, H.264 1280 × 720, 24 fps, sem áudio, faststart) e `idea-space-v2.webp` (57.012 bytes); o poster é um quadro da própria cena em 2,25 segundos, sem recorte.
- SHA256 do filme web: `c2dcbe0c887cb9f21edf6e1065abcf7bec1146b1b3d1b252aca7385b6a40b183`.

### Comando enviado

```text
Create one continuous 8-second seamless cinematic CGI environment for an immersive digital product studio website. A vast near-black midnight-blue architectural space with a reflective obsidian floor. In the LOWER CENTRAL HALF, a spectacular kinetic sculpture made of THREE sweeping interwoven translucent smoked-glass ribbons unfolds into an open luminous gateway. Fine champagne-gold and restrained cyan light streams travel through the ribbons like ideas becoming connected. A few precise thin glass modules orbit it slowly at different depths, with delicate particles and convincing reflections. It feels like a living creative engine, intricate and authored, not a generic liquid blob or a rotating logo. The camera makes a smooth 12-degree lateral orbit, creating obvious foreground/background parallax, while the ribbons breathe open and elegantly return to their original arrangement. Keep the TOP 40 PERCENT dark, calm and empty so large HTML headlines remain readable. Keep the sculpture comfortably inside the CENTRAL 60 PERCENT with generous room, no edge cropping. Rich physical depth, believable glass, elegant slow movement, strong silhouette and clean negative space. End on the same composition and lighting as the start for a seamless loop. No people, animals, faces, letters, logos, words, fake software screens, interfaces, watermarks, explosions, jump cuts, smoke or strobing. Silent visual scene, 16:9.
```

## Implementação

- Abertura central com público pessoa física e jurídica, sites, sistemas e assistentes personalizados. A escolha da necessidade prepara a mensagem do CTA, sem enviar contato.
- Desktop com pelo menos 1024 × 700: palco sticky com três capítulos ligados à rolagem nativa via GSAP/ScrollTrigger. Nenhum controlador de rolagem adicional.
- Luz, traços e um deslocamento suave da cena reagem ao cursor; produtos reais entram no terceiro capítulo. FullCommerce mantém a identificação de dados de demonstração.
- Telas estreitas, baixa altura, redução de movimento ou economia de dados mantêm uma apresentação direta; o enquadramento usa contain e retirou o sangramento e a largura de 180% da versão anterior.
- Filme com controle de pausa, poster em SSR e política existente de visibilidade e preferências. Em telas pequenas, somente a abertura oferece “Animar cena” por iniciativa do visitante; redução de movimento, economia de dados e conexões lentas continuam preservadas. As outras mídias mantêm a política anterior.
- Bordas da cena suavizadas com máscaras, preservando o enquadramento contain. Contraste localizado na copy; botão flutuante da Nora reduzido em telas pequenas, com nome acessível preservado.
- Texto e links permanecem em HTML, sem telas de software geradas por IA. A saída de um capítulo ou a troca de perfil não deixa o foco preso em um controle oculto.
- Esta revisão é **local**, sem commit, push ou publicação.

## Validação e checkpoint

- ESLint do Hero e `git diff --check`: aprovados.
- 22 testes existentes de política de mídia, imagens autênticas e geometria das galerias: aprovados.
- Os seis testes de política de mídia foram repetidos após acrescentar a reprodução manual: aprovados.
- Build de 54 rotas e TypeScript: aprovados. Revisão final: `-q5PPDt483PQunAVAYMZE`.
- Prévia da validação original: http://127.0.0.1:3187/pt?qa=1&revision=-q5PPDt483PQunAVAYMZE. Porta3186 de outro projeto preservada.
- Atualização2026-10-01: o motion aprovado foi preservado na candidata da Nora `rDkqEDrPuUz_xaJnIUsey`, acessível por http://127.0.0.1:3188/pt?qa=1&revision=rDkqEDrPuUz_xaJnIUsey.3188 é o proxy local autenticado;3187 é o renderer interno. Evidência atual: `docs/nora-conversation-briefing.md`. Não houve nova geração de imagem/vídeo ou mudança nos assets do filme.
- Hash do manifesto servido corresponde ao build local; hash do filme servido corresponde ao asset acima.
- Abertura observada em desktop, 700 px, 390 px e 320 px, sem overflow horizontal. Filme carregado e reproduzindo; pausa e retomada verificadas no elemento de vídeo.
- Escolha de assistente personalizado prepara a mensagem correta do CTA. Não foi enviada mensagem ou lead.
- No celular: nenhum vídeo antes do toque; “Animar cena” carregou a mídia de 1280 × 720 e iniciou reprodução. Nome acessível do botão da Nora preservado.
- Resposta ao cursor observada no DOM: deslocamento de -4,31 px e inclinação de -10,06 graus. Preferência por menos movimento removeu a timeline e o vídeo, preservando título visível e ausência de overflow. Emulação restaurada após a verificação.
- Os três capítulos foram observados durante rolagem real. Teclado/PageDown retirou foco do CTA oculto e o manteve no palco visível.
- O cartão do ArchScene levou ao caso real em `#project-archscene` (topo a 96 px, abaixo do cabeçalho). Ao sair da abertura, o vídeo parou fora da tela.
- Capturas da revisão final: `hero-desktop.png`, `hero-experience.png`, `hero-products.png`, `hero-narrow.png`, `hero-mobile.png` e `hero-mobile-320.png` no diretório de evidências informado acima.
- A indisponibilidade temporária da webview foi resolvida após Jean voltar à conversa, permitindo concluir os testes visuais e de interação.
- Encerramento da validação original: QA e candidata concluídos; a abertura no painel retornou `queued` naquela sessão. A atualização da Nora acima passa a ser a entrada atual da prévia local. Isso não é publicação.
