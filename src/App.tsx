import { Hero } from "./components/Hero";
import { ClientLogos } from "./components/ClientLogos";
import { ProblemSection } from "./components/ProblemSection";
import { SolutionSection } from "./components/SolutionSection";
import { WhatWeDo } from "./components/WhatWeDo";
import { CTAForm } from "./components/CTAForm";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <ClientLogos />
      <ProblemSection />
      <SolutionSection />
      <WhatWeDo />
      <CTAForm />
    </div>
  );
}