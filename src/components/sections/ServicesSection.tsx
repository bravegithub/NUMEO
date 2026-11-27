"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import MagicBadge from "@/components/ui/magic-badge";
import MagicCard from "@/components/ui/magic-card";
import AnimationContainer from "@/components/global/animation-container";
import MaxWidthWrapper from "@/components/global/max-width-wrapper";
import { services } from "@/data/services";

export function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-28 relative">
      <MaxWidthWrapper>
        {/* En-tête de section */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
          <AnimationContainer delay={0.1}>
            <MagicBadge title="Nos Pôles d'Expertise" />
          </AnimationContainer>

          <AnimationContainer delay={0.2}>
            <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold font-heading tracking-tight text-foreground">
              Des solutions complètes pour votre transformation digitale
            </h2>
          </AnimationContainer>

          <AnimationContainer delay={0.3}>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              De l&apos;idée initiale jusqu&apos;à l&apos;hébergement et la maintenance,
              NUMEO met à votre disposition un savoir-faire technique et créatif rigoureux.
            </p>
          </AnimationContainer>
        </div>

        {/* Grille des services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-14">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <AnimationContainer key={service.id} delay={0.1 * (index + 1)}>
                <MagicCard className="p-6 sm:p-7 flex flex-col justify-between h-full rounded-2xl border border-border/70 hover:border-primary/50 transition-all duration-300">
                  <div>
                    {/* Icône de service */}
                    <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                      <IconComponent className="h-6 w-6" />
                    </div>

                    {/* Titre & Description */}
                    <h3 className="font-heading text-xl font-semibold text-foreground tracking-tight">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                      {service.shortDescription}
                    </p>

                    {/* Points clés */}
                    <ul className="mt-6 space-y-2 border-t border-border/60 pt-5">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-foreground/80">
                          <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 mt-6 border-t border-border/40">
                    <Link
                      href="/contact"
                      className="text-xs sm:text-sm font-medium text-primary hover:text-primary/80 transition-colors inline-flex items-center gap-1.5"
                    >
                      Discuter de ce service
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </MagicCard>
              </AnimationContainer>
            );
          })}
        </div>

        {/* Lien de pied de section */}
        <div className="mt-14 text-center">
          <AnimationContainer delay={0.4}>
            <Button asChild variant="outline" size="lg" className="gap-2">
              <Link href="/services">
                Consulter tous nos services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </AnimationContainer>
        </div>
      </MaxWidthWrapper>
    </section>
  );
}

export default ServicesSection;
