# Territórios: NoizOcupa, Coletivo Kamikaze, Coletivo Desordem e noismemo studios (Etapa 6, B1/B21; T20)

Páginas novas em `/territorios/noizocupa` e `/territorios/coletivo-kamikaze`, mais a faixa de temas em todos os territórios.

## O que existe

- Dados em `content/territorios.json` (campos novos opcionais: `visual`, `slogan`, `anuncio`, `agenda`; tipos em `lib/territorios.ts`).
- Página: `components/territorios/PaginaDoColetivo.tsx`, escolhida em `app/[lang]/territorios/[slug]/page.tsx` quando o território tem `visual`. O Na Atividade segue com a página dele, sem mudança.
- Cores de cada identidade: `lib/territorios-identidades.ts`.
- Faixa de temas (marquee): `components/territorios/Letreiro.tsx` (reexportado por `components/Territorios.tsx`). Aparece no Na Atividade, nos dois novos e, com os temas de todos, na lista `/territorios`.
- Vídeo: `components/territorios/PlayerDoAnuncio.tsx`; leitura do arquivo local em `lib/territorios-video.ts`.
- Textos de interface: chaves novas em `territorios` nos 6 idiomas (`anuncio*`, `agenda*`, `letreiro*`). O conteúdo dos coletivos (JSON) está só em português; nos outros idiomas aparece o aviso de "sem tradução" (rascunho).

## Para o Jonathan: colocar o vídeo

1. Peça aos coletivos o arquivo original do vídeo (não baixe do Instagram).
2. Salve como `public/territorios/noizocupa/anuncio.mp4` e `public/territorios/coletivo-kamikaze/anuncio.mp4` (H.264/AAC, de preferência até 20 MB).
3. Refaça o build. Se o arquivo existe, a página toca o `<video>` local (nada de fora, `preload="none"`). Se não existe, aparece o cartão "Carregar o vídeo do Instagram".
4. Pendente de acessibilidade: o vídeo local precisa de legenda (`<track kind="captions">` com arquivo .vtt) e, se tiver fala, transcrição. Combinar com os coletivos.

## Privacidade

- Nada de terceiros carrega sozinho. O quadro do Instagram (`instagram.com/p/<código>/embed/`) só é criado depois do clique, com aviso de que abre conteúdo da Meta. A CSP (`next.config.ts`) ganhou `https://www.instagram.com` só em `frame-src`.
- Nenhuma contagem, nenhum rastreio, nenhum script externo. Não mostramos número de seguidores nem curtidas.
- O link "Abrir o post no Instagram" fica sempre visível.

## Faixa de temas (marquee acessível)

- O leitor de tela lê uma lista escondida, uma vez só; as cópias que giram são `aria-hidden`.
- Pausa ao passar o mouse, ao focar e pelo botão de pausa (`aria-pressed`), WCAG 2.2.2.
- Com `prefers-reduced-motion` ou no modo leve (`data-light`), a faixa não anda: os temas quebram de linha e o botão some.

## Fontes e o que conferir

- Texto do NoizOcupa: legenda do post do anúncio (instagram.com/p/DfQT6U0uJ2G/) e perfil (instagram.com/noizocupa): coletivo de Itanhaém (SP), "A cultura acontece onde a vida acontece", educação popular gratuita e acessível, Festa das Crianças em 21 de novembro, 13h, Escola de Samba Unidos do Guapurá, apoio por mensagem direta. **Conferir data, ano e endereço com o coletivo antes de divulgar.** A página usa só texto: nenhuma foto de criança.
- Texto do Kamikaze: perfil (instagram.com/coletivokamikaze): lema "Sonhando sem coleira"; temas audiovisual periférico, olhares negros e LGBTQIAPN+, cultura de favela "para os nossos". A biografia veio cortada ("Núcleo de...") e cidade e pessoas não aparecem no que é público: **o Jonathan deve pedir ao coletivo o texto de apresentação, a cidade e os nomes**.
- **Identidade visual:** o Instagram bloqueou a leitura visual dos anúncios (do NoizOcupa veio só a legenda; do Kamikaze, nada do post). As cores e letras foram criadas de forma coerente com o que é público, sem copiar arte: NoizOcupa = amarelo de cartaz, azul-noite, laranja, letra grossa, adesivos inclinados; Kamikaze = sala de cinema escura, magenta, fita de filme e marcação de tempo. **Conferir com o anúncio de cada coletivo e ajustar em `lib/territorios-identidades.ts` e nas classes de `PaginaDoColetivo.tsx`.**
  - **Atualizado em 06/11/2026 (T20):** os perfis foram abertos no Chrome do Jonathan e cada página ganhou o desenho da identidade real do coletivo; o que foi observado está em `docs/territorios/IDENTIDADES.md` (o parágrafo acima fica como registro do primeiro desenho).

## Desenho próprio, logos e coletivos novos (T20, 06/11/2026)

- Quatro páginas com identidade própria, nenhuma repetida: NoizOcupa (vinho, creme e mostarda, cartaz colado), Coletivo Kamikaze (amarelo da logo com verde-bandeira, rosa e azul dos cartazes e letreiro de lâmpadas; antes era só rosa e preto), Coletivo Desordem (`/territorios/coletivo-desordem`, Cubatão: preto, spray amarelo e vermelho, letras tortas) e noismemo studios (`/territorios/noisme-studios`: preto e branco, ficha técnica, a elipse NM).
- A abertura de cada página mostra a **logo** do coletivo (campo `logo` em `content/territorios.json`, arquivo `public/territorios/<slug>/logo.webp`, crédito "Logo cedida pelo coletivo"). O cartaz da festa do NoizOcupa foi para a agenda. Na lista `/territorios`, os coletivos com logo aparecem pela logo.
- As logos são a foto de perfil do Instagram (150 px ampliada): **pedir a cada coletivo o arquivo original**.
- Os textos dos vídeos do NoizOcupa e do Kamikaze foram reescritos curtos, com o que os coletivos postaram (data, lugar, como apoiar), sem narração.
- Desordem e noismemo têm só o que está público no perfil; **pedir a cada um o texto de apresentação, quem faz parte e os trabalhos**. Ainda não há vídeo de anúncio deles.
- Contraste AA conferido pelo teste para `tinta`, `papel`, `rotulo`, `botaoTexto` e todas as cores de `acentos`.

- Grafia: "NoizOcupa" (N e O maiúsculos, junto). O nome aparece sem `uppercase` no CSS para não virar "NOIZOCUPA".

## Oriki Futuro: sexto território (19/11/2026)

- Oriki Futuro (`/territorios/oriki-futuro`), plataforma independente de jornalismo e curadoria musical (“vozes que ecoam”), dedicada à música, à arte e às narrativas de artistas negros, LGBTQIA+ e independentes. Fundador e editor criativo: William Souza, o Uill (@uilliamfotos).
- Conteúdo do portfólio 2026 do coletivo (feito pelo Uill, cedido pelo Jonathan): a apresentação, os valores, os números do Instagram (1,2 mi de visualizações entre 30/07 e 28/10/2026), o site próprio no ar em 03/11/2026 e os formatos editoriais (Radar Oriki, Oriki do Mês, Disco, Faixa, Preview).
- Identidade própria (`visual: "oriki"`): o dourado medido na capa do portfólio (#bb9416) sobre preto quente, o creme da capa, a letra gorda e redonda do nome (Bungee) e a espiral de caderno na moldura da logo. A logo (os círculos concêntricos com a haste) foi redesenhada em vetor a partir da capa do portfólio: **pedir ao coletivo o arquivo original**.
- Pendente: a **cidade** do coletivo (não consta no portfólio nem no Instagram) e as fotos/cartazes do perfil, se o coletivo quiser ceder. O **vídeo de anúncio** da parceria está na página nos moldes dos outros territórios: o reel em colaboração @institutoluciaorg × @orikifuturo (instagram.com/reel/DfyZPbPuNAw/, publicado em 16/11/2026) baixado e servido do próprio site (`anuncio.mp4` + `anuncio-capa.webp`, player com preload="none"). Pendem as **legendas (.vtt)**: o vídeo é musical (áudio 8D, sem fala aparente) e o PlayerDoAnuncio ainda não tem trilha de legenda - quando tiver, registrar o .vtt. A arte conceitual do território (o cartaz de palco abaixo do letreiro) foi gerada pelo Instituto Lúcia e aprovada pelo coletivo; o site do coletivo é orikifuturo.com.br.
- A autorização de uso dos textos, da logo e das imagens foi informada pelo Jonathan em nome do coletivo; guardar o registro por escrito, como com os outros coletivos.

## Quebrada Fênix: sétimo território (19/11/2026)

- Quebrada Fênix (`/territorios/quebrada-fenix`), movimento sociopolítico, marca de moda autoral e sustentável e ecossistema de impacto social de Guarulhos (SP): “movidos pela força de quem abriu caminhos, vestimos o mundo de futuro”. Fundador: Uta Theodoro (@odiamantenigga); com Dani Pereira Lopes (@pacoteaberto), autora do projeto OKUARA.
- Conteúdo do manifesto cedido pelo coletivo (enviado pelo Jonathan): a origem no clube de moda da E.E. Professor Allyrio de Figueiredo Brasil (2023, primeiro desfile “Liberdade de Expressão”), a chegada da Dani e o desfile no centro comunitário A-SOL (2024), a reconstrução, a transmutação têxtil e o upcycling, os quatro eixos do OKUARA e os Content Days como laboratório de portfólio e renda.
- Identidade própria (`visual: "fenix"`): o preto da logo tribal de chamas e da passarela, o vermelho vivo e o rosa dos looks, o branco da renda e o azul do denim reconstruído; a letra de mão de rua (Sedgwick Ave Display). A logo é a foto de perfil do Instagram (o QF tribal, 150 px ampliada): **pedir ao coletivo o arquivo original**.
- **Sem arte conceitual** (pedido do Jonathan, diferente do Oriki): a capa e a galeria usam as fotos do desfile no A-SOL publicadas no perfil (set/out/2026).
- Pendente: vídeo de anúncio da parceria (quando houver, nos moldes dos outros territórios, com legenda .vtt) e a confirmação do coletivo de que quem aparece nas fotos autorizou a imagem (Código Civil, art. 20).
- A autorização de uso dos textos, da logo e das imagens foi informada pelo Jonathan em nome do coletivo; guardar o registro por escrito, como com os outros coletivos.

## Casa de Cultura de Jacarepaguá: oitavo território (dez/2026)

- Casa de Cultura de Jacarepaguá (`/territorios/casa-de-cultura-jacarepagua`), instituição cultural comunitária da Taquara (Rio): Centro de Memória da Baixada de Jacarepaguá (exposição O Sertão Carioca – a outra margem do Rio), Casa do Artesão e Caminhada Cultural Rota a Pé (segundo sábado do mês, até a Fazenda da Taquara). Instagram @casadeculturajpa; site https://casadeculturajpa.com.br/ (campo novo `site`, aparece como botão na abertura e na lista de links).
- Textos resumidos do site oficial da Casa (páginas Home, Quem somos, Centro de Memória, Casa do Artesão e Rota a Pé); nada além do que está lá. **A página não mostra pessoas** (`pessoas: []`, sem nomes no texto). **Conferir o texto com a Casa antes de divulgar.**
- Identidade própria (`visual: "casa"`, tema "casarão de memória", a única clara entre os territórios com identidade): creme de parede caiada, terracota de telha, marrom-café e verde-azulado de azulejo; a letra é a romana de placa de museu (Cinzel). A abertura é a **foto real da fachada** (campo `capa`, `public/territorios/casa-de-cultura-jacarepagua/fachada.webp`, enviada pelo Jonathan; **autor e autorização de uso a confirmar com a Casa**) em moldura de museu com faixa de azulejo, e a placa com o nome e o endereço (campo `endereco`) embaixo. A estrutura é a mesma dos outros coletivos (abertura, letreiro, quem são, destaque, agenda e links com a linha do tempo `marcos` das áreas, parceria, crédito); só o desenho muda. Contraste AA conferido pelo teste.
- **Sem logo oficial por enquanto**: o campo `logo` fica de fora e o teste de logos ignora a identidade `casa`. Quando a Casa ceder a logo, acrescentar `logo` (WebP até 100 KB, 1080 px, e 1920 px até 300 KB) e tirar a exceção `comLogo` em `scripts/testar-territorios.mjs`. 
- Autorização de uso do texto e da marca: ainda por registrar por escrito com a Casa (parceria em conversa, `termo de parceria` pendente).

## Lei (conferida em planalto.gov.br)

- Lei 9.610/1998, art. 29, caput: a utilização da obra depende de autorização prévia e expressa do autor. A liberação dos coletivos para vídeos e imagens foi informada pelo Jonathan; guardar o registro por escrito. O crédito aparece na página e o vídeo do Instagram não é baixado nem copiado.
- Imagem de pessoas no vídeo (Código Civil, art. 20; dados sensíveis na LGPD, Lei 13.709/2018, art. 5º, II e art. 11; artigos citados de memória, não reconferidos nesta etapa): a autorização é do coletivo, mas confirmar com ele que quem aparece autorizou.
- ECA (Lei 8.069/1990): nenhuma imagem de criança é publicada nesta página.

## Teste

`npm run testar:territorios` confere os dados, os 6 idiomas, a CSP e os contratos do player e da faixa.
