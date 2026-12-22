import Reveal from "./Reveal";
import { SITE_COPY } from "@/lib/content";

export default function Process() {
  const { process } = SITE_COPY;

  return (
    <section className="bg-soft px-5 py-20 sm:py-24" aria-labelledby="process-heading">
      <Reveal className="mx-auto max-w-6xl">
        <h2 id="process-heading" className="section-heading">
          {process.heading}
        </h2>
        <ol className="mt-12 grid gap-8 lg:grid-cols-3 lg:gap-6">
          {process.steps.map((step, index) => (
            <li key={step.title} className="relative rounded-2xl border border-line bg-white p-6 pt-10 shadow-sm">
              <span className="absolute -top-5 left-6 flex h-11 w-11 items-center justify-center rounded-full bg-primary text-base font-extrabold text-white ring-8 ring-soft">
                {index + 1}
              </span>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">
                Step {index + 1}
              </p>
              <h3 className="mt-2 text-xl font-extrabold text-ink">{step.title}</h3>
              <p className="mt-3 text-base leading-7 text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
