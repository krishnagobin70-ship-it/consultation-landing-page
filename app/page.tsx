import Benefits from "@/components/Benefits";
import CTAForm from "@/components/CTAForm";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import Urgency from "@/components/Urgency";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Benefits />
      <Process />
      <Urgency />
      <CTAForm />
    </main>
  );
}
