import type { Metadata } from "next";
import { SEO_COPY, SITE_COPY, VIMEO_URL, WHATSAPP_NUMBER } from "@/lib/content";

export const metadata: Metadata = {
  title: SEO_COPY.thankYouTitle,
  robots: { index: false, follow: false },
};

function getVimeoEmbedUrl(url: string) {
  if (!url.trim()) return "";
  const match = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  return match ? `https://player.vimeo.com/video/${match[1]}` : "";
}

export default function ThankYouPage() {
  const { thankYou } = SITE_COPY;
  const hasLiveBackend = Boolean(
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
  );
  const embedUrl = getVimeoEmbedUrl(VIMEO_URL);
  const whatsappUrl = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(thankYou.whatsappMessage)}`
    : "";

  /*
   * TODO: Keep this check in place until NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY is
   * configured and tested. Do not show a real confirmation before then.
   */
  const heading = hasLiveBackend
    ? {
        eyebrow: thankYou.eyebrow,
        before: thankYou.headlineBefore,
        highlight: thankYou.headlineHighlight,
        after: thankYou.headlineAfter,
      }
    : {
        eyebrow: thankYou.demoEyebrow,
        before: thankYou.demoHeadlineBefore,
        highlight: thankYou.demoHeadlineHighlight,
        after: thankYou.demoHeadlineAfter,
      };

  return (
    <main className="relative isolate overflow-hidden px-5 pb-20 pt-8 sm:pt-12">
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-x-0 -top-52 -z-10 mx-auto h-[38rem] max-w-5xl" />
      <section className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-primary">
          {heading.eyebrow}
        </p>
        <h1 className="mt-4 text-balance text-4xl font-extrabold leading-tight tracking-[-0.04em] text-ink sm:text-5xl">
          {heading.before}
          <span className="text-primary">{heading.highlight}</span>
          {heading.after}
        </h1>

        {!hasLiveBackend ? (
          <p className="mx-auto mt-5 max-w-xl rounded-xl border border-primary/15 bg-primary/5 px-4 py-3 text-sm font-semibold leading-6 text-muted">
            {thankYou.demoNote}
          </p>
        ) : null}

        {embedUrl ? (
          <div className="mt-10">
            <h2 className="text-2xl font-extrabold tracking-[-0.025em] text-ink sm:text-3xl">
              {thankYou.videoHeading}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-muted sm:text-lg">
              {thankYou.videoDescription}
            </p>
            <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-slate-950 shadow-soft">
              <div className="aspect-video">
                <iframe
                  src={embedUrl}
                  title={thankYou.videoTitle}
                  className="h-full w-full"
                  allow="fullscreen; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        ) : null}

        {whatsappUrl ? (
          <div className={embedUrl ? "mt-10" : "mt-8"}>
            <p className="mx-auto max-w-xl text-lg font-semibold leading-7 text-ink">
              {thankYou.whatsappPrompt}
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-whatsapp px-6 py-3.5 text-base font-extrabold text-slate-950 shadow-lg shadow-whatsapp/20 transition hover:-translate-y-0.5 hover:brightness-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-whatsapp/30 sm:w-auto motion-reduce:transform-none motion-reduce:transition-none"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="mr-2 h-5 w-5">
                <path d="M12 2a9.7 9.7 0 0 0-8.4 14.55L2 22l5.6-1.47A9.78 9.78 0 1 0 12 2Zm0 17.78a8 8 0 0 1-4.08-1.12l-.29-.17-3.32.87.89-3.23-.19-.33A8.08 8.08 0 1 1 12 19.78Zm4.43-6.05c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2a7.26 7.26 0 0 1-1.34-1.67c-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.59 4.11 3.63.57.25 1.02.4 1.37.51.58.18 1.1.16 1.51.1.46-.07 1.43-.59 1.63-1.15.2-.56.2-1.04.14-1.15-.06-.1-.22-.16-.46-.28Z" />
              </svg>
              {thankYou.whatsappButton}
            </a>
          </div>
        ) : null}
      </section>
    </main>
  );
}
