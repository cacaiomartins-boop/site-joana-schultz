import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap, useGSAP, MQ } from "../motion/setup";
import { clinic, contact, mapsLinks, messages, waLink } from "../data/clinic";
import { MapCard } from "./MapCard";
import { FitBox, Lotus, Reveal, WhatsAppButton, lotusHide, rich, track } from "./ui";

const formats = [{ v: "presencial", l: "Presencial" }, { v: "online", l: "Online" }, { v: "indecisa", l: "Ainda não sei" }];
const periods = [{ v: "manha", l: "Manhã", t: "manhã" }, { v: "tarde", l: "Tarde", t: "tarde" }];

function Callback() {
  const [fmt, setFmt] = useState("");
  const [per, setPer] = useState("");
  const [err, setErr] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const chip = (on: boolean) => `rounded-full border px-4 py-2 text-[0.92rem] lg:py-1.5 transition-colors duration-500 ${on ? "border-wine bg-wine text-ivory" : "border-bronze/35 text-text hover:border-wine"}`;
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (String(f.get("site") ?? "").trim()) return;
    const nome = String(f.get("nome") ?? "").replace(/\s+/g, " ").trim();
    if (nome.length < 2) { setErr(true); input.current?.focus(); return; }
    setErr(false);
    let msg = `Olá, ${clinic.firstName}! Meu nome é ${nome}. Vim pelo site e gostaria que você me chamasse.`;
    if (fmt === "indecisa") msg += " Ainda não decidi entre presencial e online.";
    else if (fmt) msg += ` Prefiro atendimento ${fmt}.`;
    const p = periods.find((x) => x.v === per);
    if (p) msg += ` Prefiro o período da ${p.t}.`;
    track("formulario");
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
  };
  return (
    <div data-float-avoid className="rounded-[2rem] border border-bronze/30 bg-white/70 p-7 backdrop-blur-md sm:p-9 lg:p-[clamp(1.1rem,3svh,2.25rem)]">
      <h3 id="cb-titulo" className="text-[clamp(1.75rem,2.4vw,2.25rem)] leading-[1.08] !text-ink lg:!text-[clamp(1.4rem,3.4svh,2rem)]">{contact.callback.title}</h3>
      <p className="mt-3 text-[1rem] leading-[1.65] text-text lg:mt-2 lg:text-[clamp(0.82rem,1.9svh,0.95rem)] lg:leading-[1.45]">{contact.callback.text}</p>
      <form noValidate aria-labelledby="cb-titulo" onSubmit={submit} className="mt-7 space-y-6 lg:mt-[clamp(0.6rem,1.8svh,1.5rem)] lg:space-y-[clamp(0.5rem,1.6svh,1.25rem)]">
        <div>
          <label htmlFor="cb-nome" className="text-[0.85rem] font-medium text-text">Seu nome</label>
          <input ref={input} id="cb-nome" name="nome" autoComplete="given-name" aria-invalid={err} aria-describedby={err ? "cb-erro" : undefined} className={`mt-2 h-13 w-full rounded-2xl border bg-white/60 px-4 py-3.5 lg:h-11 lg:py-2 text-ink outline-none transition-colors placeholder:text-muted focus:border-wine ${err ? "border-red-600" : "border-bronze/30"}`} />
          {err && <p id="cb-erro" role="alert" className="mt-2 text-[0.9rem] text-red-700">Por favor, digite seu nome.</p>}
        </div>
        <fieldset>
          <legend className="text-[0.85rem] font-medium text-text">Prefiro atendimento</legend>
          <div className="mt-2 flex flex-wrap gap-2.5">{formats.map((f) => (<button key={f.v} type="button" aria-pressed={fmt === f.v} onClick={() => setFmt(fmt === f.v ? "" : f.v)} className={chip(fmt === f.v)}>{f.l}</button>))}</div>
        </fieldset>
        <fieldset>
          <legend className="text-[0.85rem] font-medium text-text">Melhor período</legend>
          <div className="mt-2 flex flex-wrap gap-2.5">{periods.map((f) => (<button key={f.v} type="button" aria-pressed={per === f.v} onClick={() => setPer(per === f.v ? "" : f.v)} className={chip(per === f.v)}>{f.l}</button>))}</div>
        </fieldset>
        <div aria-hidden className="absolute -left-[9999px]"><label>Deixe este campo em branco<input name="site" tabIndex={-1} autoComplete="off" /></label></div>
        <button type="submit" className="inline-flex h-14 lg:h-12 w-full items-center justify-center gap-3 rounded-full bg-wine px-7 text-[1.02rem] font-medium text-ivory shadow-wine transition-colors duration-500 hover:bg-wine-deep">Abrir mensagem no WhatsApp<span className="sr-only"> (abre em nova aba)</span></button>
      </form>
      <p className="mt-5 text-[0.85rem] leading-snug text-text lg:mt-3 lg:text-[0.78rem]">{contact.callback.privacy} <Link to="/privacidade" className="underline underline-offset-4 hover:text-wine">Política de privacidade</Link></p>
    </div>
  );
}

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    const panel = el.querySelector("[data-cta-panel]");
    if (!panel) return;
    const mm = gsap.matchMedia();
    mm.add({ motion: MQ.motion, desktop: MQ.desktop }, (ctx) => {
      const { desktop } = ctx.conditions as any;
      const st = { trigger: panel, start: "top bottom", end: "top 22%", scrub: 0.8 };
      gsap.fromTo(panel, { clipPath: desktop ? "inset(5% 7% 3% 7% round 4rem)" : "inset(2.5% 3.5% 1.5% 3.5% round 2.5rem)" }, { clipPath: desktop ? "inset(0% round 2.5rem)" : "inset(0% round 1.75rem)", ease: "none", scrollTrigger: st });
      const inner = el.querySelector("[data-cta-inner]");
      if (inner) gsap.fromTo(inner, { y: desktop ? 90 : 40 }, { y: 0, ease: "none", scrollTrigger: st });
      const glows = el.querySelectorAll("[data-cta-glow]");
      if (glows.length) gsap.fromTo(glows, { yPercent: -12 }, { yPercent: 12, ease: "none", scrollTrigger: { trigger: panel, start: "top bottom", end: "bottom top", scrub: 1 } });
      const lot = el.querySelector("[data-cta-lotus]");
      if (lot) {
        lotusHide(lot);
        gsap.timeline({ scrollTrigger: { trigger: lot, start: "top 85%", once: true } })
          .to(lot.querySelectorAll(".lotus-petal"), { autoAlpha: 1, drawSVG: "0% 100%", duration: 1.6, stagger: 0.12, ease: "breath" })
          .to(lot.querySelectorAll(".lotus-rule"), { autoAlpha: 1, drawSVG: "0% 100%", duration: 1.2, ease: "breath" }, 0.5)
          .to(lot.querySelectorAll(".lotus-dot"), { scale: 1, duration: 0.8, ease: "back.out(2)" }, 0.55);
      }
    });
    return () => mm.revert();
  }, { scope: ref });

  return (
    <section ref={ref} id="contato" className="fit-section relative bg-cream px-2.5 py-16 sm:px-4 sm:py-20 lg:py-24">
      <div data-cta-panel className="grain relative overflow-hidden rounded-[2rem] bg-sage-soft/60 text-ink sm:rounded-[2.5rem]">
        <div data-cta-glow aria-hidden className="pointer-events-none absolute -left-[10%] -top-[25%] size-[48rem] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.8),transparent)]" />
        <div data-cta-glow aria-hidden className="pointer-events-none absolute -bottom-[30%] right-[-10%] size-[40rem] rounded-full bg-[radial-gradient(closest-side,rgba(112,42,55,0.10),transparent)]" />
        <FitBox className="relative">
        <div data-cta-inner className="container-site relative grid gap-14 py-20 sm:py-24 lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-[clamp(2.25rem,6svh,4rem)] lg:pb-[clamp(7rem,24svh,11rem)]">
          <div className="lg:col-span-6">
            <div data-cta-lotus aria-hidden className="w-24 text-bronze lg:w-[clamp(3.5rem,9svh,6rem)]"><Lotus withBase strokeWidth={1.6} className="h-auto w-full" /></div>
            <h2 className="mt-8 text-[clamp(2.3rem,4.4vw,4.25rem)] leading-[1.02] !text-ink lg:mt-[clamp(0.75rem,2.4svh,2rem)] lg:!text-[clamp(2rem,min(3.8vw,6.4svh),3.6rem)]">{rich(contact.title)}</h2>
            <p className="mt-6 max-w-[32rem] text-[1.0625rem] leading-[1.75] text-text lg:text-[clamp(0.88rem,2.05svh,1rem)] lg:leading-[1.55]">{contact.text}</p>
            <div className="mt-9 lg:mt-[clamp(0.9rem,2.6svh,2rem)] flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3">
              <WhatsAppButton message={messages.general} source="contato" variant="primary" size="lg">{contact.button}</WhatsAppButton>
              <p className="whitespace-nowrap text-[0.95rem] text-text">WhatsApp {clinic.phoneDisplay}{clinic.hours.short && <><br />{clinic.hours.short}</>}</p>
            </div>
          </div>
          <div className="lg:col-span-6 xl:col-span-5 xl:col-start-8"><Callback /></div>
        </div>

        <div className="container-site relative pb-10 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-[clamp(0.75rem,2.6svh,1.5rem)] lg:flex lg:justify-end lg:pb-0">
          <div data-float-avoid className="w-full lg:pointer-events-auto lg:w-[clamp(11rem,26svh,15rem)]">
            <MapCard mini heightClass="lg:!h-[clamp(5.5rem,16svh,9rem)]" embedUrl={mapsLinks.embed} title={`Mapa de ${clinic.district}`} district={clinic.district} street={clinic.address.street.toUpperCase()} pinName={clinic.district} pinStreet={clinic.city}>
              <p className="mt-2 flex items-center justify-between gap-3 text-[0.8rem] text-text">
                <span>{clinic.district} · {clinic.city}</span>
                <span className="flex gap-3">
                  <a href={mapsLinks.directions} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-wine">Como chegar</a>
                  <a href={mapsLinks.waze} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-wine">Waze</a>
                </span>
              </p>
            </MapCard>
          </div>
        </div>
        </FitBox>
      </div>
    </section>
  );
}
