"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, FolderKanban } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import MagicBadge from "@/components/ui/magic-badge";
import MagicCard from "@/components/ui/magic-card";
import AnimationContainer from "@/components/global/animation-container";
import MaxWidthWrapper from "@/components/global/max-width-wrapper";
import { projects } from "@/data/projects";

// Catégories uniques
const categories = [
  "Tous",
  ...Array.from(new Set(projects.map((p) => p.category))),
];

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState("Tous");

  const filteredProjects =
    selectedCategory === "Tous"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="py-16 md:py-24">
      <MaxWidthWrapper>
        {/* En-tête */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <AnimationContainer delay={0.1}>
            <MagicBadge title="Nos Réalisations" />
          </AnimationContainer>

          <AnimationContainer delay={0.2}>
            <h1 className="mt-6 text-3xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight text-foreground">
              Le portfolio de nos projets livrés
            </h1>
          </AnimationContainer>

          <AnimationContainer delay={0.3}>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              Chaque produit numérique conçu par NUMEO répond à une problématique métier précise : streaming vidéo, outils juridiques sensibles ou plateformes de réservation en temps réel.
            </p>
          </AnimationContainer>
        </div>

        {/* Filtres par catégorie */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-14">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 border ${
                selectedCategory === category
                  ? "bg-primary text-primary-foreground border-primary shadow-sm"
                  : "bg-muted/40 text-muted-foreground border-border hover:text-foreground hover:bg-muted"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Grille des projets */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <AnimationContainer key={project.slug} delay={0.1 * (index + 1)}>
              <MagicCard className="p-0 overflow-hidden rounded-2xl border border-border/70 hover:border-primary/50 transition-all duration-300 flex flex-col justify-between h-full bg-card/60">
                <div>
                  <div className="h-52 w-full bg-gradient-to-br from-muted/80 via-primary/10 to-muted/40 p-6 flex flex-col justify-between border-b border-border/60">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono px-2.5 py-1 rounded bg-background/80 text-foreground border border-border/60">
                        {project.year}
                      </span>
                      <span className="text-xs font-medium px-2.5 py-1 rounded bg-primary/15 text-primary border border-primary/20">
                        {project.category}
                      </span>
                    </div>

                    <h2 className="font-heading text-2xl font-bold text-foreground">
                      {project.title}
                    </h2>
                  </div>

                  <div className="p-6">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {project.shortDescription}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs font-normal">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 mt-auto">
                  <Button asChild className="w-full gap-2">
                    <Link href={`/portfolio/${project.slug}`}>
                      Explorer l&apos;étude de cas
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </MagicCard>
            </AnimationContainer>
          ))}
        </div>
      </MaxWidthWrapper>
    </div>
  );
}
