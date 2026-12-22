import About from "@/components/About";
import Audience from "@/components/Audience";
import Benefits from "@/components/Benefits";
import CTAForm from "@/components/CTAForm";
import Deliverables from "@/components/Deliverables";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import Urgency from "@/components/Urgency";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Benefits />
      <Deliverables />
      <Process />
      <Audience />
      <About />
      <FAQ />
      <Urgency />
      <FinalCTA />
      <CTAForm />
    </main>
  );
}
