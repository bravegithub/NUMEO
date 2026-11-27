import React from "react";
import {
  HeroSection,
  ServicesSection,
  PortfolioSection,
  ProcessSection,
  WhyUsSection,
  StatsSection,
  TestimonialsSection,
  CTASection,
} from "@/components/sections";

export default function HomePage() {
  return (
    <div className="relative w-full overflow-x-hidden">
      {/* 1. Hero */}
      <HeroSection />

      {/* 2. Pôles d'expertise et services */}
      <ServicesSection />

      {/* 3. Réalisations et projets à la une */}
      <PortfolioSection />

      {/* 4. Méthode en 5 étapes */}
      <ProcessSection />

      {/* 5. Pourquoi choisir NUMEO */}
      <WhyUsSection />

      {/* 6. Chiffres clés (masqué automatiquement si données placeholder) */}
      <StatsSection />

      {/* 6b. Témoignages clients (masqué automatiquement si données placeholder) */}
      <TestimonialsSection />

      {/* 7. Appel à l'action final */}
      <CTASection />
    </div>
  );
}
