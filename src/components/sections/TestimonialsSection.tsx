"use client";

import React from "react";
import { Star } from "lucide-react";
import MagicBadge from "@/components/ui/magic-badge";
import MagicCard from "@/components/ui/magic-card";
import AnimationContainer from "@/components/global/animation-container";
import MaxWidthWrapper from "@/components/global/max-width-wrapper";
import { testimonials } from "@/data/testimonials";

export function TestimonialsSection() {
  // Règle stricte : masquer automatiquement la section si les avis sont des placeholders
  const realTestimonials = testimonials.filter((t) => !t.isPlaceholder);

  if (realTestimonials.length === 0) {
    return null;
  }

  return (
    <section className="py-20 md:py-28 relative">
      <MaxWidthWrapper>
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
          <AnimationContainer delay={0.1}>
            <MagicBadge title="Témoignages Clients" />
          </AnimationContainer>

          <AnimationContainer delay={0.2}>
            <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold font-heading tracking-tight text-foreground">
              La confiance de nos partenaires
            </h2>
          </AnimationContainer>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
          {realTestimonials.map((item, index) => (
            <AnimationContainer key={item.id} delay={0.15 * (index + 1)}>
              <MagicCard className="p-7 rounded-2xl border border-border/70 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: item.rating || 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed italic">
                    &ldquo;{item.content}&rdquo;
                  </p>
                </div>
                <div className="pt-6 mt-6 border-t border-border/50">
                  <div className="font-heading text-sm font-semibold text-foreground">
                    {item.author}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {item.role} &mdash; {item.company}
                  </div>
                </div>
              </MagicCard>
            </AnimationContainer>
          ))}
        </div>
      </MaxWidthWrapper>
    </section>
  );
}

export default TestimonialsSection;
