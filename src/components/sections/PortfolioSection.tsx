"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Layers, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import MagicBadge from "@/components/ui/magic-badge";
import MagicCard from "@/components/ui/magic-card";
import AnimationContainer from "@/components/global/animation-container";
import MaxWidthWrapper from "@/components/global/max-width-wrapper";
import { projects } from "@/data/projects";

export function PortfolioSection() {
  return (
    <section id="realisations" className="py-20 md:py-28 bg-muted/20 relative">
      <MaxWidthWrapper>
        {/* En-tête */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
          <AnimationContainer delay={0.1}>
            <MagicBadge title="Nos Réalisations" />
          </AnimationContainer>

          <AnimationContainer delay={0.2}>
            <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold font-heading tracking-tight text-foreground">
              Des projets concrets menés avec exigence
            </h2>
          </AnimationContainer>

          <AnimationContainer delay={0.3}>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              Découvrez un aperçu des applications et plateformes numériques développées
              pour répondre aux besoins spécifiques de chaque secteur.
            </p>
          </AnimationContainer>
        </div>

        {/* Grille des 3 projets */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-14">
          {projects.map((project, index) => (
            <AnimationContainer key={project.slug} delay={0.15 * (index + 1)}>
              <MagicCard className="p-0 overflow-hidden rounded-2xl border border-border/70 hover:border-primary/50 transition-all duration-300 flex flex-col justify-between h-full bg-card/60">
                <div>
                  {/* Visuel d'illustration stylisé */}
                  <div className="relative h-48 sm:h-52 w-full bg-gradient-to-br from-muted/60 via-primary/5 to-muted/40 border-b border-border/60 flex flex-col justify-between p-5 overflow-hidden">
                    <div className="flex items-center justify-between w-full z-10">
                      <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-background/80 backdrop-blur-md text-foreground border border-border/60">
                        {project.year}
                      </span>
                      <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-primary/10 text-primary border border-primary/20">
                        {project.category}
                      </span>
                    </div>

                    <div className="z-10 mt-auto">
                      <div className="font-heading text-2xl font-bold tracking-tight text-foreground">
                        {project.title}
                      </div>
                    </div>

                    {/* Décoration géométrique en arrière-plan */}
                    <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
                  </div>

                  {/* Corps de la carte */}
                  <div className="p-6">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {project.shortDescription}
                    </p>

                    {/* Tags technologiques */}
                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 3).map((tech, idx) => (
                        <Badge
                          key={idx}
                          variant="secondary"
                          className="text-[11px] font-normal bg-muted/80 text-muted-foreground"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Pied de carte avec lien vers l'étude de cas */}
                <div className="p-6 pt-0 mt-auto">
                  <Button asChild variant="outline" size="sm" className="w-full gap-2 group justify-between">
                    <Link href={`/portfolio/${project.slug}`}>
                      <span>Découvrir le projet</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </div>
              </MagicCard>
            </AnimationContainer>
          ))}
        </div>

        {/* Bouton vers tout le portfolio */}
        <div className="mt-14 text-center">
          <AnimationContainer delay={0.4}>
            <Button asChild size="lg" className="gap-2">
              <Link href="/portfolio">
                Explorer tous les projets
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </AnimationContainer>
        </div>
      </MaxWidthWrapper>
    </section>
  );
}

export default PortfolioSection;
