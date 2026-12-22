import { buttonClassName } from "./Button";
import Reveal from "./Reveal";
import { SITE_COPY } from "@/lib/content";

export default function FinalCTA() {
  const { finalCta } = SITE_COPY;

  return (
    <section className="px-5 py-14 sm:py-16" aria-labelledby="final-cta-heading">
      <Reveal className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-3xl bg-ink px-6 py-12 text-center shadow-soft sm:px-10 sm:py-14">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(79,70,229,0.45),transparent_38%),radial-gradient(circle_at_80%_80%,rgba(14,165,233,0.25),transparent_38%)]" />
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-sky-300">{finalCta.eyebrow}</p>
        <h2 id="final-cta-heading" className="mx-auto mt-3 max-w-4xl text-balance text-3xl font-extrabold leading-tight tracking-[-0.035em] text-white sm:text-4xl lg:text-5xl">
          {finalCta.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">{finalCta.description}</p>
        <a href="#book" className={`${buttonClassName} mt-8 w-full max-w-sm rounded-full bg-white text-primary shadow-white/10 hover:bg-slate-50 sm:w-auto`}>
          {finalCta.cta}
        </a>
        <p className="mt-3 text-sm font-medium text-slate-400">{finalCta.note}</p>
      </Reveal>
    </section>
  );
}
