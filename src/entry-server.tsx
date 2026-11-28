import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
import { homeSeo, notFoundSeo, privacySeo, themeSeo, type PageSeo } from "./data/seo";
import { themes } from "./data/clinic";

export function render(url: string) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  );
}

export const pages: { out: string; url: string; seo: PageSeo }[] = [
  { out: "index.html", url: "/", seo: homeSeo },
  ...themes.map((t) => ({ out: `terapia/${t.slug}/index.html`, url: `/terapia/${t.slug}`, seo: themeSeo(t.slug) })),
  { out: "privacidade/index.html", url: "/privacidade", seo: privacySeo },
  { out: "404.html", url: "/pagina-nao-encontrada", seo: notFoundSeo },
];
