"use client";

import React from "react";
import MagicBadge from "@/components/ui/magic-badge";
import MagicCard from "@/components/ui/magic-card";
import AnimationContainer from "@/components/global/animation-container";
import MaxWidthWrapper from "@/components/global/max-width-wrapper";
import { processSteps } from "@/data/process";

export function ProcessSection() {
  return (
    <section id="process" className="py-20 md:py-28 relative">
      <MaxWidthWrapper>
        {/* En-tête */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
          <AnimationContainer delay={0.1}>
            <MagicBadge title="Notre Méthode" />
          </AnimationContainer>

          <AnimationContainer delay={0.2}>
            <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold font-heading tracking-tight text-foreground">
              Un processus éprouvé en 5 étapes
            </h2>
          </AnimationContainer>

          <AnimationContainer delay={0.3}>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              De l&apos;immersion dans votre métier jusqu&apos;à la mise en production,
              nous appliquons une rigueur constante pour garantir le succès de vos projets.
            </p>
          </AnimationContainer>
        </div>

        {/* Grille des 5 étapes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-14">
          {processSteps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <AnimationContainer key={step.step} delay={0.1 * (index + 1)}>
                <MagicCard className="p-6 sm:p-7 rounded-2xl border border-border/70 hover:border-primary/50 transition-all duration-300 h-full flex flex-col justify-between">
                  <div>
                    {/* Numéro et Icône */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center">
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <span className="font-heading text-3xl font-extrabold text-muted-foreground/30 font-mono">
                        0{step.step}
                      </span>
                    </div>

                    {/* Titre & Description */}
                    <h3 className="font-heading text-xl font-semibold text-foreground tracking-tight">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Livrables */}
                  {step.deliverables && step.deliverables.length > 0 && (
                    <div className="mt-6 pt-5 border-t border-border/50">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground block mb-2">
                        Livrables types :
                      </span>
                      <ul className="space-y-1">
                        {step.deliverables.map((item, idx) => (
                          <li key={idx} className="text-xs text-foreground/80 flex items-center gap-1.5">
                            <span className="h-1 w-1 rounded-full bg-primary" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </MagicCard>
              </AnimationContainer>
            );
          })}
        </div>
      </MaxWidthWrapper>
    </section>
  );
}

export default ProcessSection;
