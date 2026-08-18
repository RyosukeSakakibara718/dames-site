import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import Features from "@/components/sections/Features";
import PenaltyShowcase from "@/components/sections/PenaltyShowcase";
import Testimonials from "@/components/sections/Testimonials";
import Stats from "@/components/sections/Stats";
import Download from "@/components/sections/Download";

export default function Home() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <Features />
      <PenaltyShowcase />
      <Testimonials />
      <Stats />
      <Download />
    </>
  );
}
