import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Sparkles, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import MagicBadge from "@/components/ui/magic-badge";
import AnimationContainer from "@/components/global/animation-container";
import MaxWidthWrapper from "@/components/global/max-width-wrapper";
import { services } from "@/data/services";
import { CTASection } from "@/components/sections/CTASection";

export const metadata = {
  title: "Nos Services",
  description:
    "Découvrez l'ensemble des expertises de NUMEO : développement web, mobile, UI/UX design, logiciels métiers sur mesure, conseil stratégique et maintenance.",
};

export default function ServicesPage() {
  return (
    <div className="py-16 md:py-24">
      <MaxWidthWrapper>
        {/* En-tête */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-20">
          <AnimationContainer delay={0.1}>
            <MagicBadge title="Expertises & Solutions" />
          </AnimationContainer>

          <AnimationContainer delay={0.2}>
            <h1 className="mt-6 text-3xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight text-foreground">
              Des solutions numériques de haute volée pour vos ambitions
            </h1>
          </AnimationContainer>

          <AnimationContainer delay={0.3}>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              NUMEO mobilise des compétences pointues pour transformer vos idées et processus métiers en applications performantes, sécurisées et intuitives.
            </p>
          </AnimationContainer>
        </div>

        {/* Sections alternées par service */}
        <div className="space-y-24 md:space-y-32">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            const isReversed = index % 2 === 1;

            return (
              <div
                key={service.id}
                id={service.id}
                className="scroll-mt-28"
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center ${
                    isReversed ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Colonne Contenu (7 colonnes) */}
                  <div
                    className={`lg:col-span-7 space-y-6 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center">
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-mono font-semibold uppercase tracking-wider text-primary">
                        Service 0{index + 1}
                      </span>
                    </div>

                    <h2 className="font-heading text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
                      {service.title}
                    </h2>

                    <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                      {service.detailedDescription || service.shortDescription}
                    </p>

                    {/* Liste des bénéfices clés */}
                    {service.benefits && (
                      <div className="space-y-3 pt-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-foreground/80 block">
                          Ce que vous gagnez :
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {service.benefits.map((benefit, idx) => (
                            <div
                              key={idx}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/85"
                            >
                              <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                              <span>{benefit}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Tags technologiques */}
                    {service.technologies && (
                      <div className="pt-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-2">
                          Technologies & Outils :
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {service.technologies.map((tech, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs font-normal">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="pt-4">
                      <Button asChild size="default" className="gap-2">
                        <Link href={`/contact?service=${service.id}`}>
                          Lancer ce projet avec NUMEO
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>

                  {/* Colonne Visuelle Stylisée (5 colonnes) */}
                  <div
                    className={`lg:col-span-5 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="relative rounded-2xl border border-border/80 bg-gradient-to-br from-card/90 via-muted/40 to-card/70 p-6 sm:p-8 backdrop-blur-xl shadow-xl space-y-6 overflow-hidden">
                      {/* Aura décorative */}
                      <div className="absolute top-0 right-0 w-44 h-44 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

                      <div className="flex items-center justify-between pb-4 border-b border-border/60">
                        <span className="text-xs font-mono text-muted-foreground">
                          {service.id}.numeo
                        </span>
                        <span className="inline-block h-2 w-2 rounded-full bg-primary" />
                      </div>

                      <div className="space-y-4">
                        <h4 className="font-heading text-base font-semibold text-foreground">
                          Périmètre & Livrables
                        </h4>
                        <ul className="space-y-2.5">
                          {service.features.map((feat, idx) => (
                            <li
                              key={idx}
                              className="p-3 rounded-lg bg-background/70 border border-border/60 text-xs sm:text-sm text-foreground/90 flex items-center gap-2"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </MaxWidthWrapper>

      {/* CTA Final */}
      <CTASection />
    </div>
  );
}
