import { useSeo } from "../components/Seo";
import { clinic } from "../data/clinic";
import { homeLd } from "../data/schema";
import { Hero } from "../components/Hero";
import { Mirror } from "../components/Mirror";
import { Manifesto } from "../components/Manifesto";
import { Themes } from "../components/Themes";
import { About } from "../components/About";
import { Process } from "../components/Process";
import { Office } from "../components/Office";
import { Psychoeducation } from "../components/Psychoeducation";
import { Faq } from "../components/Faq";
import { Contact } from "../components/Contact";

export function Home({ notFound = false }: { notFound?: boolean }) {
  useSeo({ title: clinic.seo.title, description: "Psicóloga clínica no Rio de Janeiro. Psicoterapia online e presencial para adolescentes, adultos e idosos. Agende pelo WhatsApp.", path: "/", noindex: notFound, jsonLd: notFound ? undefined : homeLd });
  return (
    <>
      <Hero />
      <Mirror />
      <Manifesto />
      <Themes />
      <About />
      <Process />
      <Office />
      <Psychoeducation />
      <Faq />
      <Contact />
    </>
  );
}
