import { CalculatorSection } from "./components/calculator/calculator-section";
import { CtaSection } from "./components/cta/cta-section";
import { GpuSection } from "./components/gpu/gpu-section";
import { HeroSection } from "./components/hero/hero-section";
import { PartnersSection } from "./components/partners/partners-section";
import { PerformanceSection } from "./components/performance/performance-section";
import { ProblemSection } from "./components/problem/problem-section";
import { StatsSection } from "./components/stats/stats-section";
import { WhySection } from "./components/why/why-section";
import { HomeEffects } from "./home-effects";

export function HomePage() {
  return (
    <main id="top">
      <HeroSection />
      <GpuSection />
      <StatsSection />
      <ProblemSection />
      <PerformanceSection />
      <CalculatorSection />
      <WhySection />
      <PartnersSection />
      <CtaSection />
      <HomeEffects />
    </main>
  );
}
