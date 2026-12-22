import Reveal from "./Reveal";
import { SITE_COPY } from "@/lib/content";

export default function FAQ() {
  const { faq } = SITE_COPY;

  return (
    <section id="faq" className="scroll-mt-24 bg-soft px-5 py-16 sm:py-20" aria-labelledby="faq-heading">
      <Reveal className="mx-auto max-w-4xl">
        <p className="section-eyebrow text-center">{faq.eyebrow}</p>
        <h2 id="faq-heading" className="section-heading">{faq.heading}</h2>
        <p className="section-description">{faq.description}</p>

        <div className="mt-10 space-y-3">
          {faq.items.map((item, index) => (
            <details key={item.question} className="group rounded-2xl border border-line bg-white p-5 shadow-sm open:border-primary/25 open:shadow-soft sm:p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-left text-base font-extrabold text-ink marker:hidden sm:text-lg">
                <span>{item.question}</span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform group-open:rotate-45 motion-reduce:transition-none">
                  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                    <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <p className="mt-4 border-t border-line pt-4 text-base leading-7 text-muted">{item.answer}</p>
              {index === 0 ? <span className="sr-only">Frequently asked question</span> : null}
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
