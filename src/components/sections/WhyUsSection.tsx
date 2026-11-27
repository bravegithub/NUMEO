"use client";

import React from "react";
import { CheckCircle2, ShieldCheck, Zap, Users, Code, Award } from "lucide-react";
import MagicBadge from "@/components/ui/magic-badge";
import AnimationContainer from "@/components/global/animation-container";
import MaxWidthWrapper from "@/components/global/max-width-wrapper";

const reasons = [
  {
    icon: Code,
    title: "Développement 100% Sur Mesure",
    description:
      "Chaque ligne de code est conçue pour vos cas d'usage métiers. Nous n'imposons aucune solution préformatée mais construisons l'outil qui sert précisément vos objectifs.",
  },
  {
    icon: ShieldCheck,
    title: "Excellence Technique & Code Pérenne",
    description:
      "Nous appliquons les meilleurs standards de développement (TypeScript, architectures modulaires, sécurité des données) pour livrer des applications fiables et maintenables sur le long terme.",
  },
  {
    icon: Users,
    title: "Accompagnement Proche & Agile",
    description:
      "Un dialogue transparent à chaque étape du projet. Vous disposez d'une visibilité totale sur les avancées, les livrables intermédiaires et le respect des calendriers.",
  },
  {
    icon: Zap,
    title: "Performance & Scalabilité",
    description:
      "Des temps de chargement réduits au minimum et des architectures cloud pensées pour monter en charge sans heurts au fur et à mesure de votre croissance.",
  },
];

export function WhyUsSection() {
  return (
    <section id="a-propos" className="py-20 md:py-28 bg-muted/20 relative">
      <MaxWidthWrapper>
        {/* En-tête */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
          <AnimationContainer delay={0.1}>
            <MagicBadge title="Pourquoi Choisir NUMEO" />
          </AnimationContainer>

          <AnimationContainer delay={0.2}>
            <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold font-heading tracking-tight text-foreground">
              L&apos;alliance de la rigueur d&apos;ingénierie et du pragmatisme métier
            </h2>
          </AnimationContainer>

          <AnimationContainer delay={0.3}>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              Nous concevons des produits technologiques solides qui créent une réelle
              valeur ajoutée pour votre organisation et vos utilisateurs.
            </p>
          </AnimationContainer>
        </div>

        {/* 4 Piliers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mt-14">
          {reasons.map((reason, index) => {
            const IconComponent = reason.icon;
            return (
              <AnimationContainer key={index} delay={0.15 * (index + 1)}>
                <div className="p-7 rounded-2xl border border-border/70 bg-card/60 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 flex items-start gap-5">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center shrink-0">
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-foreground tracking-tight">
                      {reason.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </div>
              </AnimationContainer>
            );
          })}
        </div>
      </MaxWidthWrapper>
    </section>
  );
}

export default WhyUsSection;
