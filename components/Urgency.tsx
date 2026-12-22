import Reveal from "./Reveal";
import { URGENCY_COPY } from "@/lib/content";

export default function Urgency() {
  if (!URGENCY_COPY.trim()) return null;

  return (
    <section className="px-5 py-10" aria-label="Important information">
      <Reveal className="mx-auto max-w-4xl rounded-2xl border border-primary/20 bg-primary/5 p-6 text-center">
        <p className="text-lg font-bold text-ink">{URGENCY_COPY}</p>
      </Reveal>
    </section>
  );
}
