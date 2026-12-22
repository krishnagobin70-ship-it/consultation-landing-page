import { buttonClassName } from "./Button";
import { SITE_COPY } from "@/lib/content";

export default function Hero() {
  const { hero } = SITE_COPY;

  return (
    <section className="relative isolate overflow-hidden border-b border-line/70 px-5 py-12 sm:py-16 lg:py-20">
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute inset-x-0 -top-48 -z-10 mx-auto h-[42rem] max-w-6xl"
      />
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
        <div className="text-center lg:text-left">
          <p className="section-eyebrow">{hero.eyebrow}</p>
          <h1 className="mt-4 text-balance text-4xl font-extrabold leading-[1.06] tracking-[-0.045em] text-ink sm:text-5xl lg:text-6xl">
            {hero.headlineBeforeCustomer}
            <span className="text-primary">{hero.customerHighlight}</span>
            {hero.headlineAfterCustomer}
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-balance text-2xl font-extrabold leading-tight tracking-[-0.03em] text-ink sm:text-3xl lg:mx-0 lg:text-4xl">
            {hero.subheading}
          </p>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg lg:mx-0">
            {hero.description}
          </p>

          <div className="mt-8 flex flex-col items-center lg:items-start">
            <a href="#book" className={`${buttonClassName} w-full max-w-sm rounded-full sm:w-auto`}>
              {hero.cta}
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="ml-2 h-5 w-5">
                <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <p className="mt-3 text-sm font-medium text-muted">{hero.note}</p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div aria-hidden="true" className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-primary/12 to-secondary/12 blur-2xl" />
          <div className="overflow-hidden rounded-3xl border border-primary/15 bg-white/95 shadow-soft">
            <div className="h-1.5 bg-gradient-to-r from-primary to-secondary" />
            <div className="p-6 sm:p-8">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-primary">{hero.cardEyebrow}</p>
              <h2 className="mt-3 text-2xl font-extrabold tracking-[-0.025em] text-ink sm:text-3xl">{hero.cardHeading}</h2>
              <ul className="mt-6 space-y-4">
                {hero.cardItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base font-semibold leading-7 text-ink">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                        <path d="m5 10 3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-xl bg-soft px-4 py-3 text-sm font-semibold leading-6 text-muted">{hero.cardNote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
