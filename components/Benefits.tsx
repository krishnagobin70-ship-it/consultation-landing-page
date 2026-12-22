import Reveal from "./Reveal";
import { SITE_COPY } from "@/lib/content";

export default function Benefits() {
  const { benefits } = SITE_COPY;

  return (
    <section className="px-5 py-20 sm:py-24" aria-labelledby="benefits-heading">
      <Reveal className="mx-auto max-w-6xl">
        <h2 id="benefits-heading" className="section-heading">
          {benefits.heading}
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {benefits.items.map((item, index) => (
            <article
              key={item}
              className="group rounded-2xl border border-line bg-white p-6 shadow-soft transition duration-200 hover:-translate-y-1 hover:border-primary/25 motion-reduce:transform-none motion-reduce:transition-none"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-sm font-extrabold text-white">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="mt-5 text-base font-semibold leading-7 text-ink">{item}</p>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
