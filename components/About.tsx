import Reveal from "./Reveal";
import { SITE_COPY } from "@/lib/content";

export default function About() {
  const { about } = SITE_COPY;

  return (
    <section id="about" className="scroll-mt-24 px-5 py-16 sm:py-20" aria-labelledby="about-heading">
      <Reveal className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="relative mx-auto w-full max-w-md">
          <div aria-hidden="true" className="absolute -inset-5 -z-10 rounded-[2rem] bg-gradient-to-br from-primary/15 to-secondary/15 blur-2xl" />
          <div className="rounded-3xl bg-gradient-to-br from-primary to-secondary p-[1px] shadow-soft">
            <div className="rounded-[calc(1.5rem-1px)] bg-white p-8 sm:p-10">
              <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-primary">Shah Madhu</p>
              <p className="mt-3 text-3xl font-extrabold tracking-[-0.04em] text-ink sm:text-4xl">AI Marketing Expert</p>
              <div className="mt-7 h-1 w-20 rounded-full bg-gradient-to-r from-primary to-secondary" />
              <p className="mt-7 text-base font-semibold leading-7 text-muted">Simple strategy. Practical priorities. A plan built for your business.</p>
            </div>
          </div>
        </div>

        <div>
          <p className="section-eyebrow">{about.eyebrow}</p>
          <h2 id="about-heading" className="mt-3 text-balance text-3xl font-extrabold leading-tight tracking-[-0.035em] text-ink sm:text-4xl lg:text-5xl">
            {about.heading}
          </h2>
          <div className="mt-5 space-y-4 text-base leading-7 text-muted sm:text-lg">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ul className="mt-7 space-y-3">
            {about.points.map((point) => (
              <li key={point} className="flex items-center gap-3 text-base font-semibold text-ink">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                    <path d="m5 10 3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
