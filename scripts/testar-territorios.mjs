// Instituto Lúcia — © Jonathan Santos. Licença: AGPL-3.0-or-later (veja LICENSE).
// Teste (node puro) do pacote Territórios: dados do NoizOcupa e do Coletivo Kamikaze, chaves nos 6 idiomas,
// CSP do Instagram, faixa de temas acessível e o player que só carrega depois do clique.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const raiz = process.cwd();
const ler = (...p) => fs.readFileSync(path.join(raiz, ...p), "utf8");
let n = 0;
const ok = (nome, fn) => {
  fn();
  n += 1;
  console.log(`ok - ${nome}`);
};

const dados = JSON.parse(ler("content", "territorios.json")).territorios;
const por = (slug) => dados.find((t) => t.slug === slug);

ok("slugs únicos e Na Atividade intacto", () => {
  assert.equal(new Set(dados.map((t) => t.slug)).size, dados.length);
  assert.ok(por("na-atividade"));
  assert.equal(por("na-atividade").visual, undefined);
});

ok("NoizOcupa: grafia, Instagram e post do anúncio", () => {
  const t = por("noizocupa");
  assert.equal(t.nome, "NoizOcupa");
  assert.equal(t.instagram, "noizocupa");
  assert.equal(t.anuncio.post, "DfQT6U0uJ2G");
  assert.equal(t.visual, "noizocupa");
  assert.ok(t.temas.length >= 4);
});

ok("Coletivo Kamikaze: Instagram e post do anúncio", () => {
  const t = por("coletivo-kamikaze");
  assert.equal(t.nome, "Coletivo Kamikaze");
  assert.equal(t.instagram, "coletivokamikaze");
  assert.equal(t.anuncio.post, "DfQoZbIOMZt");
  assert.equal(t.visual, "kamikaze");
  assert.ok(t.temas.length >= 4);
});

ok("trilhas indicadas existem e não há palavras proibidas", () => {
  for (const t of dados) {
    for (const trilha of t.trilhas) assert.ok(fs.existsSync(path.join(raiz, "content", "trilhas", trilha, "_trilha.md")), trilha);
    assert.doesNotMatch(JSON.stringify(t), /universidade|diploma/i);
  }
});

const chaves = ["anuncioKicker", "anuncioLoad", "anuncioAviso", "anuncioAbrir", "anuncioQuadro", "anuncioLocal", "agendaKicker", "agendaQuando", "agendaOnde", "letreiroRotulo", "letreiroPausar", "letreiroRetomar", "cartaoVer", "quemSao", "videos", "videoRotulo", "videoOriginal", "agendaLinks", "parceria", "parceriaTexto"];
ok("chaves novas nos 6 idiomas", () => {
  for (const l of ["pt", "en", "es", "fr", "ru", "zh"]) {
    const d = JSON.parse(ler("i18n", `${l}.json`)).territorios;
    for (const k of chaves) assert.ok(typeof d[k] === "string" && d[k].length > 0, `${l}.${k}`);
  }
});

ok("CSP libera o Instagram só em frame-src", () => {
  const c = ler("next.config.ts");
  assert.match(c, /const instagram = "https:\/\/www\.instagram\.com"/);
  assert.equal((c.match(/\$\{instagram\}/g) ?? []).length, 1);
  assert.match(c, /frame-src[^\n]*\$\{instagram\}/);
});

ok("player: embed só depois do clique, vídeo local sem pré-carga", () => {
  const p = ler("components", "territorios", "PlayerDoAnuncio.tsx");
  assert.match(p, /useState\(false\)/);
  assert.match(p, /aberto \?/);
  assert.match(p, /preload="none"/);
  assert.doesNotMatch(p, /<script/);
  const v = ler("lib", "territorios-video.ts");
  assert.match(v, /anuncio\.mp4/);
  assert.match(v, /A-Za-z0-9_-/);
});

ok("letreiro: lista para leitor de tela, cópias aria-hidden, botão de pausa", () => {
  const l = ler("components", "territorios", "Letreiro.tsx");
  assert.match(l, /sr-only/);
  assert.match(l, /aria-hidden/);
  assert.match(l, /aria-pressed/);
  const css = ler("app", "globals.css");
  // Com o mouse por cima a faixa continua andando (05/11/2026); só o botão para (WCAG 2.2.2).
  assert.doesNotMatch(css, /\.letreiro:hover \.letreiro-trilho/);
  assert.doesNotMatch(css, /\.letreiro:focus-within \.letreiro-trilho/);
  assert.match(css, /\.letreiro\[data-parado\] \.letreiro-trilho \{\s*animation-play-state: paused/);
  assert.match(css, /prefers-reduced-motion: reduce\) \{\s*\.letreiro-trilho/);
});

ok("o letreiro anda dentro dos territórios e saiu da abertura de /territorios", () => {
  assert.match(ler("app", "[lang]", "territorios", "[slug]", "page.tsx"), /<Letreiro /);
  assert.match(ler("components", "territorios", "PaginaDoColetivo.tsx"), /<Letreiro/);
  assert.doesNotMatch(ler("app", "[lang]", "territorios", "page.tsx"), /<Letreiro/);
});

ok("NoizOcupa e Kamikaze preenchidos com o perfil: imagens existem, em WebP, com texto alternativo e crédito", () => {
  for (const slug of ["noizocupa", "coletivo-kamikaze"]) {
    const t = por(slug);
    const fotos = [t.capa, ...(t.galeria?.fotos ?? []), ...(t.campanhas ?? []).flatMap((c) => c.fotos)].filter(Boolean);
    assert.ok(fotos.length >= 3, `${slug}: poucas imagens`);
    for (const f of fotos) {
      assert.match(f.src, new RegExp(`^/territorios/${slug}/[a-z0-9-]+\\.webp$`), f.src);
      assert.ok(fs.existsSync(path.join(raiz, "public", f.src)), f.src);
      assert.ok(fs.statSync(path.join(raiz, "public", f.src)).size < 300_000, `${f.src} grande demais`);
      assert.ok(f.alt && f.alt.length > 10, `${f.src} sem alt`);
    }
    assert.match(t.credito, new RegExp(`@${t.instagram} no Instagram, uso autorizado pelo coletivo`));
    for (const m of t.marcos.itens) if (m.post) assert.match(m.post, /^[A-Za-z0-9_-]{6,20}$/);
    const video = path.join(raiz, "public", "territorios", slug, "anuncio.mp4");
    if (fs.existsSync(video)) assert.ok(fs.statSync(video).size <= 20 * 1024 * 1024, `${slug}: vídeo acima de 20 MB`);
  }
});

// T20 (06/11/2026): cada coletivo com o seu desenho, a logo na abertura e dois coletivos novos.
const comVisual = dados.filter((t) => t.visual);
// A logo da Casa de Cultura de Jacarepaguá é a do site oficial deles (512 px, sem versão 1920) e o crédito é outro.
const comLogo = comVisual.filter((t) => t.visual !== "casa");

ok("Desordem e noismemo studios: territórios novos com Instagram e visual próprio", () => {
  const d = por("coletivo-desordem");
  assert.equal(d.instagram, "coletivodesordem");
  assert.equal(d.visual, "desordem");
  const nm = por("noisme-studios");
  assert.equal(nm.instagram, "noismemostudios");
  assert.equal(nm.visual, "noisme");
  for (const t of [d, nm]) {
    assert.ok(t.temas.length >= 4, `${t.slug}: poucos temas`);
    assert.ok(t.trilhas.length >= 1, `${t.slug}: sem trilha`);
    assert.ok(t.credito && /Logo cedida pelo coletivo/.test(t.credito), `${t.slug}: crédito da logo`);
  }
  assert.equal(new Set(dados.map((t) => t.numero)).size, dados.length);
});

// 19/11/2026: sexto território, Oriki Futuro (jornalismo e curadoria musical), já com identidade própria tirada do
// portfólio 2026 cedido pelo coletivo: o dourado, o creme da capa, a letra gorda e redonda e a espiral de caderno.
// 19/11/2026: sétimo território, Quebrada Fênix (moda autoral e sustentável de Guarulhos), com identidade própria
// tirada da logo tribal de chamas e das fotos do desfile no A-SOL. Sem arte conceitual (pedido do Jonathan): a capa
// e a galeria usam as fotos do perfil, com uso de imagem autorizado.
ok("Quebrada Fênix: sétimo território, com identidade própria e o conteúdo do manifesto", () => {
  const q = por("quebrada-fenix");
  assert.equal(q.numero, 7);
  assert.equal(q.nome, "Quebrada Fênix");
  assert.equal(q.instagram, "quebradafenix");
  assert.equal(q.visual, "fenix");
  assert.ok(q.temas.length >= 4, "poucos temas");
  assert.ok(q.trilhas.length >= 1, "sem trilha");
  assert.match(q.quem, /Uta Theodoro/);
  assert.match(q.quem, /Dani Pereira Lopes/);
  assert.equal(q.pessoas[0].instagram, "odiamantenigga");
  assert.equal(q.pessoas[1].instagram, "pacoteaberto");
  assert.match(q.credito, /@quebradafenix no Instagram, uso autorizado pelo coletivo/);
  const fotos = [q.capa, ...(q.galeria?.fotos ?? [])].filter(Boolean);
  assert.ok(fotos.length >= 3, "poucas imagens");
  for (const f of fotos) {
    assert.match(f.src, /^\/territorios\/quebrada-fenix\/[a-z0-9-]+\.webp$/, f.src);
    assert.ok(fs.existsSync(path.join(raiz, "public", f.src)), f.src);
    assert.ok(fs.statSync(path.join(raiz, "public", f.src)).size < 300_000, `${f.src} grande demais`);
    assert.ok(f.alt && f.alt.length > 10, `${f.src} sem alt`);
  }
});

// 19/11/2026: efeitos de fogo na Quebrada Fênix (pedido do Jonathan): brasas que sobem na abertura, lampejo no
// letreiro e o nome pulsando. Só CSS, sem JS; acesos apenas no modo escuro para quem não pediu menos movimento.
ok("Quebrada Fênix: efeitos de fogo com respeito ao modo leve e ao menos movimento", () => {
  const css = ler("styles", "territorios-coletivos.css");
  const pagina = ler("components", "territorios", "PaginaDoColetivo.tsx");
  assert.match(pagina, /className="fenix-brasas"/);
  assert.match(css, /\.fenix-brasas \{/);
  assert.match(css, /@keyframes fenix-brasas-sobem/);
  assert.match(css, /@keyframes fenix-letreiro-fogo/);
  assert.match(css, /@keyframes fenix-nome-brasa/);
  const trechoFogo = css.slice(css.indexOf(".fenix-brasas {"));
  assert.match(trechoFogo, /@media \(prefers-reduced-motion: no-preference\)/);
  assert.match(trechoFogo, /:root:not\(\[data-light\]\) \.fenix-brasas/);
  assert.match(trechoFogo, /:root:not\(\[data-light\]\) \[data-identidade="fenix"\] \.col-letreiro/);
  assert.match(trechoFogo, /:root:not\(\[data-light\]\) \.fenix-nome/);
});

ok("Oriki Futuro: sexto território, com identidade própria e o conteúdo do portfólio", () => {
  const o = por("oriki-futuro");
  assert.equal(o.numero, 6);
  assert.equal(o.nome, "Oriki Futuro");
  assert.equal(o.instagram, "orikifuturo");
  assert.equal(o.visual, "oriki");
  assert.ok(o.temas.length >= 4, "poucos temas");
  assert.ok(o.trilhas.length >= 1, "sem trilha");
  assert.match(o.quem, /William Souza/);
  assert.equal(o.pessoas[0].instagram, "uilliamfotos");
  assert.equal(o.anuncio.post, "DfyZPbPuNAw", "o anúncio é o reel em colaboração com o @institutoluciaorg");
  assert.match(o.anuncio.titulo, /Oriki Futuro × Instituto Lúcia/);
  const videoOriki = path.join(raiz, "public", "territorios", "oriki-futuro", "anuncio.mp4");
  assert.ok(fs.existsSync(videoOriki), "anuncio.mp4 local");
  assert.ok(fs.statSync(videoOriki).size <= 20 * 1024 * 1024, "anuncio.mp4 acima de 20 MB");
  assert.ok(fs.existsSync(path.join(raiz, "public", o.anuncio.capa)), "capa do anúncio");
  assert.match(o.credito, /@orikifuturo e @institutoluciaorg no Instagram, uso autorizado pelo coletivo/);
  assert.ok(o.capa && o.capa.src.endsWith("arte-territorio.webp"), "a arte conceitual aprovada é a capa");
  assert.match(o.credito, /arte do território é conceitual/, "crédito da arte conceitual");
});

ok("Casa de Cultura de Jacarepaguá: território nº 8, visual casa, links oficiais, sem pessoas e logo do site oficial", () => {
  const c = por("casa-de-cultura-jacarepagua");
  assert.ok(c, "território ausente");
  assert.equal(c.nome, "Casa de Cultura de Jacarepaguá");
  assert.equal(c.numero, 8);
  assert.equal(dados.indexOf(c), dados.length - 1);
  assert.equal(c.visual, "casa");
  assert.equal(c.instagram, "casadeculturajpa");
  assert.equal(c.site.url, "https://casadeculturajpa.com.br/");
  assert.deepEqual(c.pessoas, []);
  assert.equal(c.logo.src, "/territorios/casa-de-cultura-jacarepagua/logo.webp");
  assert.ok(fs.existsSync(path.join(raiz, "public", c.logo.src)), "logo da Casa");
  assert.ok(fs.statSync(path.join(raiz, "public", c.logo.src)).size < 100_000, "logo da Casa leve");
  assert.ok(c.logo.alt.length > 20 && c.logo.credito, "alt e crédito da logo");
  assert.equal(c.endereco.rua, "Rua Alberto Soares Sampaio, 72");
  assert.equal(c.endereco.bairro, "Taquara");
  assert.ok(c.marcos.itens.length >= 3);
  assert.ok(c.destaque && c.historia && c.citacao, "mesmos blocos dos outros coletivos");
  const todo = JSON.stringify(c);
  for (const termo of ["Centro de Memória", "O Sertão Carioca", "Casa do Artesão", "Rota a Pé"]) assert.ok(todo.includes(termo), termo);
  assert.doesNotMatch(todo, /Alexandra|Luciliane|Malu|Teca/, "a página não mostra pessoas");
  const pagina = ler("components", "territorios", "PaginaDoColetivo.tsx");
  assert.doesNotMatch(pagina, /casa-placa/, "nada de placa sobreposta à foto");
  assert.match(pagina, /className="casa-capa"/);
  assert.match(pagina, /className="casa-selo"/);
  assert.match(c.capa.src, /^\/territorios\/casa-de-cultura-jacarepagua\/fachada\.webp$/);
  assert.ok(fs.existsSync(path.join(raiz, "public", c.capa.src)), "foto da fachada");
  assert.ok(c.capa.alt.length > 30, "alt da foto");
  assert.match(pagina, /rel="noopener noreferrer" target="_blank"/);
  const css = ler("styles", "territorios-coletivos.css");
  for (const cl of [".casa-capa", ".casa-fachada-moldura", ".casa-selo-cartao", ".casa-azulejos"]) assert.match(css, new RegExp(cl.replace(".", "\\.") + " \\{"), cl);
  const ids = ler("lib", "territorios-identidades.ts");
  assert.match(ids, /\bcasa: \{ fundo: "#f4ead6"/);
});


ok("cada coletivo com identidade própria tem a sua (nenhum repete o desenho de outro)", () => {
  const visuais = comVisual.map((t) => t.visual);
  assert.equal(new Set(visuais).size, visuais.length);
  const ids = ler("lib", "territorios-identidades.ts");
  const pagina = ler("components", "territorios", "PaginaDoColetivo.tsx");
  for (const v of visuais) {
    assert.match(ids, new RegExp(`\\b${v}: \\{`), `${v} sem cores`);
    assert.match(pagina, new RegExp(`visual === "${v}" && \\(`), `${v} sem abertura própria`);
  }
});

ok("logo de cada coletivo: WebP leve, alt e crédito \"Logo cedida pelo coletivo\"", () => {
  for (const t of comLogo) {
    assert.ok(t.logo, `${t.slug}: sem logo`);
    // 20/11/2026: a logo regenerada ganha o tamanho no nome (logo-1080.webp) para furar os caches (service worker,
    // navegador e Cloudflare) que segurariam a versão antiga no endereço de sempre (logo.webp).
    assert.match(t.logo.src, new RegExp(`^/territorios/${t.slug}/logo(-1080)?\\.webp$`), t.logo.src);
    assert.ok(fs.existsSync(path.join(raiz, "public", t.logo.src)), t.logo.src);
    assert.ok(fs.statSync(path.join(raiz, "public", t.logo.src)).size < 100_000, `${t.logo.src} grande demais`);
    assert.ok(t.logo.alt.length > 20, `${t.slug}: alt da logo`);
    assert.equal(t.logo.credito, "Logo cedida pelo coletivo");
  }
});

ok("Kamikaze não é mais só rosa e preto", () => {
  const ids = ler("lib", "territorios-identidades.ts");
  const linha = ids.split("\n").find((l) => /^\s*kamikaze: \{/.test(l));
  const acentos = linha.match(/acentos: \[([^\]]*)\]/)[1].match(/#[0-9a-f]{6}/gi);
  assert.ok(acentos.length >= 4, "a paleta do Kamikaze precisa de pelo menos 4 cores");
  assert.doesNotMatch(linha, /destaque: "#ff2e88"/);
});

// Contraste WCAG AA entre as cores de cada identidade.
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contraste = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
ok("contraste AA nas cores de cada identidade", () => {
  const ids = ler("lib", "territorios-identidades.ts");
  for (const linha of ids.split("\n").filter((l) => /^\s*[a-z]+: \{ fundo:/.test(l))) {
    const nome = linha.trim().split(":")[0];
    const cor = (chave) => linha.match(new RegExp(`${chave}: "(#[0-9a-f]{6})"`, "i"))[1];
    const pares = [
      ["tinta/fundo", cor("tinta"), cor("fundo")],
      ["tinta/papel", cor("tinta"), cor("papel")],
      ["rotulo/fundo", cor("rotulo"), cor("fundo")],
      ["botaoTexto/destaque", cor("botaoTexto"), cor("destaque")],
      ...(linha.match(/acentos: \[([^\]]*)\]/)[1].match(/#[0-9a-f]{6}/gi) ?? []).flatMap((a) => [
        [`acento ${a}/fundo`, a, cor("fundo")],
        [`acento ${a}/papel`, a, cor("papel")],
      ]),
    ];
    for (const [qual, a, b] of pares) assert.ok(contraste(a, b) >= 4.5, `${nome} ${qual}: ${contraste(a, b).toFixed(2)}`);
  }
});

// 08/11/2026: a logo do Na Atividade vira a capa, as logos em 1920 px, vídeos novos e o redesenho das quatro páginas.
ok("Na Atividade: a capa da página e do cartão é a logo (SVG, WebP e capa 1920 × 1080)", () => {
  const t = por("na-atividade");
  assert.equal(t.capa.src, "/territorios/na-atividade/capa.webp");
  assert.equal(t.logo.src, "/territorios/na-atividade/logo.webp");
  for (const f of ["logo.svg", "logo.webp", "capa.webp"]) assert.ok(fs.existsSync(path.join(raiz, "public", "territorios", "na-atividade", f)), f);
  assert.match(ler("public", "territorios", "na-atividade", "logo.svg"), /#F80E11/i);
  const indice = ler("app", "[lang]", "territorios", "page.tsx");
  assert.ok(indice.indexOf("territorio.logo ?") < indice.indexOf("territorio.edicoes[0] ?"), "o cartão mostra a logo antes da capa da edição");
  assert.match(ler("app", "[lang]", "territorios", "[slug]", "page.tsx"), /territorio\.capa \? \(/);
});

ok("logos em alta: logo-1920.webp de cada coletivo com identidade própria", () => {
  for (const t of comLogo) {
    assert.equal(t.logo.grande, `/territorios/${t.slug}/logo-1920.webp`);
    const f = path.join(raiz, "public", t.logo.grande);
    assert.ok(fs.existsSync(f), t.logo.grande);
    assert.ok(fs.statSync(f).size < 300_000, `${t.logo.grande} grande demais`);
  }
  assert.ok(fs.existsSync(path.join(raiz, "public", "territorios", "noisme-studios", "logo.svg")));
});

ok("vídeos novos: arquivo local, capa, crédito com o link do reel e player com preload=metadata", () => {
  const esperados = { "coletivo-desordem": ["DcwwKbapD_w", "DbQXOI2tH6k"], "noisme-studios": ["DdmiFfLzCsG"] };
  for (const [slug, reels] of Object.entries(esperados)) {
    const t = por(slug);
    assert.deepEqual(t.videos.map((v) => v.reel), reels);
    for (const v of t.videos) {
      assert.match(v.src, new RegExp(`^/territorios/${slug}/[a-z0-9-]+\\.mp4$`));
      assert.ok(fs.existsSync(path.join(raiz, "public", v.src)), v.src);
      assert.ok(fs.statSync(path.join(raiz, "public", v.src)).size <= 20 * 1024 * 1024, `${v.src} acima de 20 MB`);
      assert.ok(v.capa && fs.existsSync(path.join(raiz, "public", v.capa)), `${v.src} sem capa`);
      assert.match(v.reel, /^[A-Za-z0-9_-]{6,20}$/);
      assert.ok(v.titulo && v.texto && v.data && v.credito, `${v.src} sem legenda ou crédito`);
    }
  }
  const p = ler("components", "territorios", "PaginaDoColetivo.tsx");
  assert.match(p, /preload="metadata"/);
  assert.match(p, /playsInline/);
  assert.match(p, /instagram\.com\/reel\//);
});

ok("redesenho: uma letra por coletivo via next/font e o material de cada mundo no CSS", () => {
  const f = ler("lib", "fontes-coletivos.ts");
  for (const fonte of ["Titan_One", "Anton", "Rubik_Spray_Paint", "Inter_Tight", "Bungee", "Cinzel", "Sedgwick_Ave_Display"]) assert.match(f, new RegExp(fonte));
  assert.equal((f.match(/preload: false/g) ?? []).length, 7);
  const css = ler("styles", "territorios-coletivos.css");
  for (const v of ["noizocupa", "kamikaze", "desordem", "noisme", "oriki", "fenix", "casa"]) assert.match(css, new RegExp(`\\[data-identidade="${v}"\\]`));
  assert.match(css, /prefers-reduced-motion: reduce/);
  assert.match(css, /:focus-visible/);
});

console.log(`${n} testes passaram`);
