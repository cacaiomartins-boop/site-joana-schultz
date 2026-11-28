import { clinic, faq, type Theme } from "./clinic";

const O = clinic.url;
const BUSINESS_ID = `${O}/#consultorio`;

const faqLd = (items: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
});

export const homeLd = { "@context": "https://schema.org", "@graph": [faqLd(faq.items)] };

export function themeLd(t: Theme) {
  const url = `${O}/terapia/${t.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: O + "/" },
          { "@type": "ListItem", position: 2, name: t.label, item: url },
        ],
      },
      {
        "@type": "Service",
        name: `Psicoterapia: ${t.label}`,
        serviceType: "Psicoterapia",
        description: t.page.metaDescription,
        url,
        provider: { "@id": BUSINESS_ID },
        areaServed: [{ "@type": "City", name: "Rio de Janeiro" }, { "@type": "Country", name: "Brasil" }],
      },
      faqLd(t.page.faq),
    ],
  };
}
