import Reveal from "./Reveal";
import { SITE_COPY } from "@/lib/content";

export default function Deliverables() {
  const { deliverables } = SITE_COPY;

  return (
    <section id="deliverables" className="scroll-mt-24 bg-soft px-5 py-16 sm:py-20" aria-labelledby="deliverables-heading">
      <Reveal className="mx-auto max-w-6xl">
        <p className="section-eyebrow text-center">{deliverables.eyebrow}</p>
        <h2 id="deliverables-heading" className="section-heading">
          {deliverables.heading}
        </h2>
        <p className="section-description">{deliverables.description}</p>

        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {deliverables.items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-2xl border border-line bg-white p-5 text-base font-semibold leading-7 text-ink shadow-sm"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                  <path d="m5 10 3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {item}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
