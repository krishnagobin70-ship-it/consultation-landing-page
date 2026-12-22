import Reveal from "./Reveal";
import { SITE_COPY } from "@/lib/content";

export default function Benefits() {
  const { benefits } = SITE_COPY;

  return (
    <section id="benefits" className="scroll-mt-24 px-5 py-16 sm:py-20" aria-labelledby="benefits-heading">
      <Reveal className="mx-auto max-w-6xl">
        <p className="section-eyebrow text-center">{benefits.eyebrow}</p>
        <h2 id="benefits-heading" className="section-heading">
          {benefits.heading}
        </h2>
        <p className="section-description">{benefits.description}</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {benefits.items.map((item, index) => (
            <article
              key={item.title}
              className="group rounded-2xl border border-line bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-primary/25 hover:shadow-soft motion-reduce:transform-none motion-reduce:transition-none sm:p-7"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-sm font-extrabold text-white shadow-lg shadow-primary/15">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-xl font-extrabold tracking-[-0.02em] text-ink">{item.title}</h3>
              <p className="mt-2 text-base leading-7 text-muted">{item.body}</p>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
