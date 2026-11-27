"use client";

import React from "react";
import AnimationContainer from "@/components/global/animation-container";
import MaxWidthWrapper from "@/components/global/max-width-wrapper";
import { stats } from "@/data/stats";

export function StatsSection() {
  // Règle stricte : masquer automatiquement la section si aucune donnée réelle n'est renseignée
  const realStats = stats.filter((stat) => !stat.isPlaceholder);

  if (realStats.length === 0) {
    return null;
  }

  return (
    <section className="py-16 border-y border-border/60 bg-muted/10 relative">
      <MaxWidthWrapper>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {realStats.map((stat, index) => (
            <AnimationContainer key={stat.id} delay={0.1 * (index + 1)}>
              <div className="space-y-1">
                <div className="font-heading text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-foreground">
                  {stat.label}
                </div>
                {stat.description && (
                  <div className="text-xs text-muted-foreground max-w-xs mx-auto">
                    {stat.description}
                  </div>
                )}
              </div>
            </AnimationContainer>
          ))}
        </div>
      </MaxWidthWrapper>
    </section>
  );
}

export default StatsSection;
