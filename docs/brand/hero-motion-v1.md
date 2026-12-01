# JE4NDEV — abertura e filme da marca

Direção substituída em 01/10/2026 após revisão de Jean: o filme lateral da marca não atendia à imersão esperada e o enquadramento cortava a composição em telas estreitas. Ver `hero-motion-v2.md`. Este documento preserva a origem e o consumo da tentativa anterior.

Revisão local de 30/09/2026. A marca plana aprovada permanece em `public/brand`. Esta cena é uma interpretação tridimensional da identidade, não uma nova logo nem uma interface de produto.

## Imagem

- Rota: ferramenta nativa ImageGen do Codex, com a prancha final da marca como referência de geometria.
- Original: `C:/Users/jeanc/.codex/generated_images/01a0f4e3-a40d-7621-9840-e1edce6e639e/exec-2ffb95c8-cddd-442b-861c-b9d1e6108b77.png`.
- Imagem usada no site: `public/media/je4ndev/brand-sculpture-v1.webp`, 1600 × 900, 65.658 bytes.
- Quadro preparado para Seedance: `public/media/je4ndev/brand-sculpture-seedance-start.png`, 1280 × 720. O mesmo quadro inicial/final ajuda a solicitar continuidade do loop.
- Exportação: Sharp, ajuste por contain, sem recortar a cena, fundo quase preto. Nenhuma tela de produto foi gerada ou alterada.

### Prompt da imagem

Use case: stylized-concept. Asset type: cinematic website hero keyframe for JE4NDEV, a digital product studio building websites, systems and personalized AI assistants for individuals and businesses. Use the supplied brand board ONLY as the identity/geometry reference. Create ONE wide landscape 16:9 cinematic CGI scene, no board, no collage, no text. The approved symbol is the pair of thick angular interlocking code-like rails to the LEFT of JE4NDEV in the reference. Preserve those TWO specific silhouette shapes and the negative diamond space between them, recognize them as one coherent mark, do not invent J4 or letter monograms. Reinterpret that exact symbol as two floating solid machined brushed-platinum objects with deep dark sides and restrained warm champagne edge highlights, subtly beveled corners and convincing thickness. Place the whole sculpture in the right half of the canvas, centered around x=73%, with room all around it and no cropping. Three-quarter view with mild perspective so the approved front silhouette is still immediately recognizable. A very restrained cool cyan rim light outlines only a few edges. Near-black seamless atmospheric studio backdrop, almost black left 45% reserved as clean negative space for website headline placed separately in HTML. Black reflective floor with a restrained soft reflection beneath the symbol, rich physical shadow, realistic premium lighting, precise architectural geometry, large sculptural scale. No bubbles, liquid blob, neon rings, abstract random floating shards, extra symbols, software interfaces, words, logos printed on surfaces, labels, watermarks, people. Render as a polished still from an authored design-studio identity film. This is a cinematic interpretation of the supplied mark, not a redesign of the actual flat logo. Sharp silhouette, elegant material detail, quiet background, asymmetric art direction.

## Filme gerado

Uma única tentativa em Seedance 2.0 Image-to-Video no Open Higgsfield autenticado de Jean, autorizada na conversa com teto de US$ 1,55. Configuração: 5 segundos, 720p, proporção da imagem 16:9, áudio desativado; o mesmo PNG foi usado como quadro inicial e final. Saldo visível passou de US$ 9,97 para US$ 8,45, diferença aproximada de US$ 1,52. Isso é uma observação do saldo, não um recibo detalhado de cobrança. Não houve segunda geração.

- Original baixado pelo navegador: `C:/Users/jeanc/Downloads/4ed734be-579d-48cc-a8f9-ee54e41d8026.mp4`.
- Arquivo no site: `public/media/je4ndev/brand-sculpture-loop-v1.mp4`.
- Inspeção por ffprobe: H.264, 1280 × 720, 24 fps, 5,041667 segundos, sem faixa de áudio.
- Exportação: remux sem recompressão, com `faststart`; 1.140.797 bytes.
- SHA256 da exportação: `3f9f18bec08e2ca9e34eea7102bfd996145483e93bed5edff3f274b8ba5606db`.
- Conferência visual: as duas peças se afastam discretamente, uma luz ciano percorre as bordas e a composição volta à posição de repouso. A sequência não altera as telas dos produtos.

### Prompt do filme

A single continuous premium CGI brand identity shot. Preserve the exact two interlocking angular metal rails, their proportions, negative-space diamond, brushed platinum material and black studio environment from the input image. Very slow cinematic camera orbit of only four degrees, almost imperceptible forward drift, a warm champagne light gently traveling along the bevels with a restrained cyan rim. The two solid rails move apart by a few centimeters, then smoothly return to precisely the original interlocking position. Calm, deliberate movement with convincing physical thickness, reflections and soft shadow. End with the same framing, lighting and silhouette as the start so the clip can loop. Keep the left 45 percent dark and empty for website copy. Do not add text, letters, symbols, UI, people, liquid deformation, extra pieces, flicker, smoke, cuts or changes to the logo geometry. Silent five-second film.

## Integração

Abertura com texto independente da mídia, composição própria para celular, movimento discreto por ponteiro somente em perfis elegíveis e fallback estático. `StudioAmbientMedia` implementa pausa, visibilidade, redução de movimento, conexão lenta, economia de dados e falhas de reprodução. O arquivo real conferido está referenciado em `Hero`; não há fonte de vídeo no HTML inicial nem carregamento em perfis estáticos. Os quatro produtos continuam usando capturas públicas e composições com fontes reais.

## Google Flow

Jean indicou seu plano Google Flow para futuras cenas antes de consumir mais saldo do Higgsfield. A conta autenticada confirmou Google AI Plus, 250 créditos disponíveis, 200 incluídos mensalmente e 50 diários (os diários são usados primeiro). Conferência no próprio Flow e em Atividade do Google Flow. Nenhuma geração, compra ou mudança de assinatura foi feita no Flow. O filme existente foi aproveitado para evitar uma geração repetida.

## Validação local

- Checkout `F:/jeanvargas.dev`, branch `main`, HEAD `c1b56cd`; alterações anteriores preservadas, sem commit ou publicação.
- Build final: `CB6wafYetUvYKEdBNZDk-`; compilação, TypeScript e 54 páginas aprovadas.
- Manifesto servido em `/_next/static/CB6wafYetUvYKEdBNZDk-/_buildManifest.js` conferido por SHA256 contra o arquivo local. O MP4 servido também corresponde exatamente ao SHA256 da exportação acima.
- 41 testes existentes da apresentação, mídia e posicionamento passaram durante a revisão; o subconjunto de 7 testes de política de movimento/roteamento passou novamente após a integração e o ajuste de interseção. Não são 48 testes distintos.
- ESLint passou nos componentes e traduções alterados; `git diff --check` passou.
- UI: reprodução do MP4 real, pausa/retomada, pausa fora da abertura, redução de movimento retirando o elemento de vídeo, celular em 390 e 320 px sem overflow nem elemento de vídeo, versão inglesa, atalho aos produtos e ao URLPivot, troca da captura de templates do MepMail e ampliação/fechamento da galeria.
- O filme exige pelo menos 15% de interseção para carregar/tocar; o botão de pausa fica visível perto do alto da cena, sem disputar o botão flutuante da Nora.
- Nora: botão de abertura preservado e conferido. A sessão do chat não iniciou no ambiente local; nenhuma resposta real, cobrança de LLM ou envio de lead foi testado.
- Prévia: `http://127.0.0.1:3187/pt?qa=1&revision=CB6wafYetUvYKEdBNZDk-`. A porta 3186 foi ocupada por outro projeto durante a revisão e foi preservada.
- Capturas selecionadas: `C:/Users/jeanc/.codex/visualizations/2026/10/01/01a0f4e3-a40d-7621-9840-e1edce6e639e/motion-v1/hero-desktop.png`, `products-desktop.png`, `hero-mobile.png` e `products-mobile.png`. As capturas mobile foram feitas na candidata anterior com o mesmo CSS/copy; o build final acrescentou somente o ajuste de interseção do filme para desktop.

Produção continua na versão anterior. Nenhuma geração adicional no Higgsfield foi feita.
