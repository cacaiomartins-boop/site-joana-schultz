import { clinic, themes } from "./clinic";
import { homeLd, themeLd } from "./schema";

export type PageSeo = { title: string; description: string; path: string; noindex?: boolean; jsonLd?: object };

export const homeSeo: PageSeo = {
  title: clinic.seo.title,
  description: "Psicóloga clínica no Rio de Janeiro. Psicoterapia online e presencial para adolescentes, adultos e idosos. Agende pelo WhatsApp.",
  path: "/",
  jsonLd: homeLd,
};

export const notFoundSeo: PageSeo = { ...homeSeo, noindex: true, jsonLd: undefined };

export const privacySeo: PageSeo = {
  title: `Política de privacidade | ${clinic.displayName}`,
  description: `Como ${clinic.displayName}, psicóloga clínica, trata os dados pessoais de quem entra em contato pelo site, conforme a LGPD.`,
  path: "/privacidade",
};

export function themeSeo(slug?: string): PageSeo {
  const t = themes.find((x) => x.slug === slug);
  if (!t) return homeSeo;
  return {
    title: t.slug === "terapia-online" ? `Terapia online com psicóloga clínica | ${clinic.displayName}` : `Terapia para ${t.label.toLowerCase()} | ${clinic.displayName}`,
    description: t.page.metaDescription,
    path: `/terapia/${t.slug}`,
    jsonLd: themeLd(t),
  };
}
