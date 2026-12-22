import { buttonClassName } from "./Button";
import { SITE_COPY } from "@/lib/content";

export default function Hero() {
  const { hero } = SITE_COPY;

  return (
    <section className="relative isolate overflow-hidden px-5 pb-20 pt-6 sm:pb-24 sm:pt-10 lg:pb-28">
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute inset-x-0 -top-36 -z-10 mx-auto h-[34rem] max-w-5xl"
      />
      <div className="mx-auto max-w-5xl text-center">
        <h1 className="text-balance text-4xl font-extrabold leading-[1.08] tracking-[-0.04em] text-ink sm:text-5xl lg:text-6xl">
          {hero.headlineBeforeCustomer}
          <span className="text-primary">{hero.customerHighlight}</span>
          {hero.headlineAfterCustomer}
        </h1>

        <p className="mx-auto mt-5 max-w-4xl text-balance text-2xl font-extrabold leading-tight tracking-[-0.025em] text-ink sm:text-3xl lg:text-4xl">
          {hero.subheadingBeforePlan}
          <span className="text-primary">{hero.planHighlight}</span>
          {hero.subheadingAfterPlan}
        </p>

        <div className="mx-auto mt-7 max-w-2xl space-y-2 text-base leading-7 text-muted sm:text-lg">
          {hero.description.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        <div className="mt-9 flex flex-col items-center">
          <a href="#book" className={`${buttonClassName} w-full max-w-sm sm:w-auto`}>
            {hero.cta}
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              className="ml-2 h-5 w-5"
            >
              <path
                d="m5 7.5 5 5 5-5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <p className="mt-3 text-sm font-medium text-muted">{hero.note}</p>
        </div>
      </div>
    </section>
  );
}
