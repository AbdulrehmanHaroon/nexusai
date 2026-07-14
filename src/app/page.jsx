import React from "react";
import LandingNav from "./components/LandingNav";
import HeroSection from "./components/HeroSection";
import TrustedSection from "./components/TrustedSection";
import FeaturesSection from "./components/FeaturesSection";
import AIToolsSection from "./components/AIToolsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import PricingSection from "./components/PricingSection";
import FAQSection from "./components/FAQSection";
import LandingFooter from "./components/LandingFooter";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <LandingNav />
      <main>
        <HeroSection />
        <TrustedSection />
        <FeaturesSection />
        <AIToolsSection />
        <TestimonialsSection />
        <PricingSection />
        <FAQSection />
      </main>
      <LandingFooter />
    </div>
  );
}
