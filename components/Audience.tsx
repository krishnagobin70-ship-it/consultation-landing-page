import Reveal from "./Reveal";
import { SITE_COPY } from "@/lib/content";

export default function Audience() {
  const { audience } = SITE_COPY;

  return (
    <section className="relative isolate overflow-hidden bg-ink px-5 py-16 sm:py-20" aria-labelledby="audience-heading">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(79,70,229,0.32),transparent_36%),radial-gradient(circle_at_80%_80%,rgba(14,165,233,0.2),transparent_34%)]" />
      <Reveal className="mx-auto max-w-6xl">
        <p className="text-center text-xs font-extrabold uppercase tracking-[0.2em] text-sky-300">{audience.eyebrow}</p>
        <h2 id="audience-heading" className="mx-auto mt-3 max-w-4xl text-balance text-center text-3xl font-extrabold leading-tight tracking-[-0.035em] text-white sm:text-4xl lg:text-5xl">
          {audience.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-7 text-slate-300 sm:text-lg">{audience.description}</p>

        <ul className="mt-10 grid gap-3 md:grid-cols-2">
          {audience.items.map((item) => (
            <li key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 text-base font-semibold leading-7 text-white backdrop-blur-sm">
              <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-br from-indigo-400 to-sky-400 shadow-[0_0_18px_rgba(56,189,248,0.6)]" />
              {item}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
