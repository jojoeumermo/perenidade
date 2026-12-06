// Instituto Lúcia — © Jonathan Santos. Licença: AGPL-3.0-or-later (veja LICENSE).
import { textosDoPlantao } from "@/i18n/plantao";
import { notFound } from "next/navigation";
import Link from "@/components/Link";
import { AjudaNoApp } from "@/components/app/AjudaNoApp";
import { textosDoAssistente } from "@/i18n/assistente";
import { ProgressoEnem } from "@/components/enem/ProgressoEnem";
import { MeuEstudo } from "@/components/estudo/MeuEstudo";
import { MetaDaSemana } from "@/components/estudo/Metas";
import { MinhasTurmas } from "@/components/estudo/MinhasTurmas";
import { NivelamentosFeitos } from "@/components/estudo/Nivelamento";
import { RegistroDeConclusao } from "@/components/estudo/RegistroDeConclusao";
import { Untranslated } from "@/components/Untranslated";
import { loadLang } from "@/i18n";
import { localePath } from "@/i18n/config";
import { AREAS_DO_ENEM } from "@/lib/enem";
import { resumosDasHabilidades } from "@/lib/enem-camada";
import { matrizDoEnem } from "@/lib/enem-conteudo";
import { ligado } from "@/lib/recursos";
import { textosDoEstudo } from "@/lib/textos-estudo";
import { textosDoAppNovo } from "@/components/app/textos-app";
import { EuDoApp as ResumoDoEu } from "@/components/app/eu";
import { ContaNoEu } from "@/components/app/ContaNoEu";

export const revalidate = 3600;

/**
 * A aba Eu do aplicativo instalado: o mesmo painel de estudo da página /meu-estudo (montado no aparelho da pessoa),
 * com a moldura e o respiro do aplicativo. Desligado o recurso "meu-estudo", a tela não existe, como no site.
 */
export default async function EuDoApp({ params }: PageProps<"/[lang]/app/eu">) {
  if (!ligado("meu-estudo")) notFound();
  const { lang, t } = await loadLang(params);
  const { s, traduzido } = textosDoEstudo(lang);
  const n = textosDoAppNovo(lang);
  return (
    <div className="app-hub">
      <header className="app-hub-cabeca">
        <h1>{s.meuEstudo.titulo}</h1>
        <p>{n.euLead}</p>
      </header>
      <ContaNoEu />
      <Untranslated lang={lang} t={t} show={!traduzido} />
      <ResumoDoEu s={s.meuEstudo} />
      {ligado("enem-curso") && (
        <Link href={localePath(lang, "/app/estudar/enem")} className="app-cartao app-cartao-tinta app-atalho-enem">
          <span className="app-cartao-titulo app-cartao-titulo-menor">{s.enem.irParaCurso} →</span>
        </Link>
      )}
      <Link href={localePath(lang, "/app/eu/caderno")} className="app-cartao app-atalho-caderno">
        <span className="app-cartao-titulo app-cartao-titulo-menor">{t.notebook.title} →</span>
      </Link>
      <RegistroDeConclusao />
      <details className="app-mais">
        <summary>{n.maisDoEstudo}</summary>
      <MeuEstudo
        s={s.meuEstudo}
        caderno={t.notebook}
        praticar={ligado("exercicios")}
        extras={
          <>
            {ligado("metas") && <MetaDaSemana s={s.metas} />}
            {ligado("nivelamento") && <NivelamentosFeitos s={s.nivelamento} />}
            {ligado("turma") && <MinhasTurmas s={s.turma} />}
            {ligado("enem-curso") && <ProgressoEnem areas={Object.fromEntries(AREAS_DO_ENEM.map((a) => [a, matrizDoEnem().areas[a].nome]))} habilidades={resumosDasHabilidades()} s={s.enem.progresso} />}
          </>
        }
      />
      </details>
      {/* A Alumia não mora no aplicativo instalado: o CSS esconde este cartão lá (links /alumia somem com data-sem-alumia).
          No navegador do celular, que veste o mesmo visual, ele é a entrada para ela. */}
      <Link href={localePath(lang, "/alumia")} data-entrada-alumia="" className="app-cartao app-atalho-alumia">
        <span className="app-cartao-titulo app-cartao-titulo-menor">{n.alumiaEntrada}</span>
        <span className="app-cartao-texto">{n.alumiaEntradaLead}</span>
      </Link>
      {/* No aplicativo o convite ao apoio não abre sozinho na primeira tela (components/OpeningNotice.tsx): ele mora aqui. */}
      <AjudaNoApp titulo={textosDoAssistente(lang).botao} />
      <Link href={localePath(lang, "/app/eu/podcasts")} className="app-cartao app-atalho-podcasts">
        <span className="app-cartao-titulo app-cartao-titulo-menor">{t.podcast.title}</span>
      </Link>
      <Link href={localePath(lang, "/app/eu/dedicatoria")} className="app-cartao app-atalho-dedicatoria">
        <span className="app-cartao-titulo app-cartao-titulo-menor">{t.dedication.title}</span>
      </Link>
      <Link href={localePath(lang, "/app/eu/plantao")} className="app-cartao app-atalho-plantao">
        <span className="app-cartao-titulo app-cartao-titulo-menor">{textosDoPlantao(lang).titulo}</span>
      </Link>
      <Link href={localePath(lang, "/app/eu/acervo")} className="app-cartao app-atalho-acervo">
        <span className="app-cartao-titulo app-cartao-titulo-menor">{t.library.title}</span>
      </Link>
      <Link href={localePath(lang, "/app/eu/mural")} className="app-cartao app-atalho-mural">
        <span className="app-cartao-titulo app-cartao-titulo-menor">{t.mural.title}</span>
      </Link>
      <Link href={localePath(lang, "/app/eu/saude")} className="app-cartao app-atalho-saude">
        <span className="app-cartao-titulo app-cartao-titulo-menor">{t.saude.title}</span>
      </Link>
      <Link href={localePath(lang, "/app/eu/voluntarios")} className="app-cartao app-atalho-voluntarios">
        <span className="app-cartao-titulo app-cartao-titulo-menor">{t.nav.volunteers}</span>
      </Link>
      <Link href={localePath(lang, "/app/eu/instituto")} className="app-cartao app-atalho-instituto">
        <span className="app-cartao-titulo app-cartao-titulo-menor">{t.nav.institute}</span>
      </Link>
      <Link href={localePath(lang, "/app/eu/apoio")} className="app-cartao app-atalho-apoiar">
        <span className="app-cartao-titulo app-cartao-titulo-menor">{n.apoiar}</span>
        <span className="app-cartao-texto">{n.apoiarLead}</span>
      </Link>
    </div>
  );
}
