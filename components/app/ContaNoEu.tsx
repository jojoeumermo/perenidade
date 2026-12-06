// Instituto Lúcia — © Jonathan Santos. Licença: AGPL-3.0-or-later (veja LICENSE).
"use client";
import Link from "@/components/Link";
import { useI18n } from "@/components/I18n";
import { localePath } from "@/i18n/config";
import { KEYS, useStored } from "@/lib/storage";

/**
 * A porta do painel interno no aplicativo (a gaveta "Mais" do site, que tinha o "Entrar" e o "Abrir painel", não existe aqui).
 * Quem entrou vê o nome e vai ao painel; quem não entrou vê "Entrar". Mesma regra do components/MaisGaveta.tsx.
 */
export function ContaNoEu() {
  const { lang, t } = useI18n();
  const sessao = useStored(KEYS.session);
  const nome = useStored(KEYS.name);
  const entrou = Boolean(sessao);
  return (
    <Link href={localePath(lang, entrou ? "/painel" : "/entrar")} className="app-cartao app-cartao-tinta app-conta-eu" data-conta-eu={entrou ? "painel" : "entrar"}>
      <span className="app-cartao-titulo app-cartao-titulo-menor">{entrou && nome ? nome : t.nav.signIn} →</span>
      {entrou && <span className="app-cartao-aux">{t.nav.openPanel}</span>}
    </Link>
  );
}
