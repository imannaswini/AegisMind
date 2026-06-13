import SiteFooter from "../components/layout/SiteFooter";
import SiteHeader from "../components/layout/SiteHeader";
import ArchitectureSection from "../components/sections/ArchitectureSection";
import ComparisonSection from "../components/sections/ComparisonSection";
import CtaSection from "../components/sections/CtaSection";
import HeroSection from "../components/sections/HeroSection";
import ProblemSection from "../components/sections/ProblemSection";
import SolutionSection from "../components/sections/SolutionSection";
import ThreatIntelSection from "../components/sections/ThreatIntelSection";
import { useLiveMetrics } from "../hooks/useLiveMetrics";

export default function LandingPage() {
  const { heroMetrics, intelligenceMetrics, threatSeries, pulseFeed } = useLiveMetrics();

  return (
    <div className="relative">
      <SiteHeader />
      <main>
        <HeroSection metrics={heroMetrics} />
        <ProblemSection />
        <SolutionSection />
        <ThreatIntelSection metrics={intelligenceMetrics} series={threatSeries} pulseFeed={pulseFeed} />
        <ArchitectureSection />
        <ComparisonSection />
        <CtaSection />
      </main>
      <SiteFooter />
    </div>
  );
}
