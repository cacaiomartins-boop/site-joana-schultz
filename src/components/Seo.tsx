import { useEffect } from "react";
import { clinic } from "../data/clinic";

type Seo = {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  jsonLd?: object;
};

const ORIGIN = clinic.url;

function setMeta(sel: string, attr: "name" | "property", key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(sel);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

export function useSeo({ title, description, path, noindex, jsonLd }: Seo) {
  useEffect(() => {
    const url = ORIGIN + path;
    document.title = title;
    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:url"]', "property", "og:url", url);
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", description);
    setMeta('meta[name="robots"]', "name", "robots", noindex ? "noindex, follow" : "index, follow, max-image-preview:large");
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = url;
    let ld = document.getElementById("ld-page");
    if (jsonLd) {
      if (!ld) {
        ld = document.createElement("script");
        ld.id = "ld-page";
        ld.setAttribute("type", "application/ld+json");
        document.head.appendChild(ld);
      }
      ld.textContent = JSON.stringify(jsonLd);
    } else ld?.remove();
    return () => { document.getElementById("ld-page")?.remove(); };
  }, [title, description, path, noindex, jsonLd]);
}
