"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  FolderKanban,
  CheckCircle2,
  BoxesLinked,
  MonitorCog,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import MagicBadge from "@/components/ui/magic-badge";
import { BorderBeam } from "@/components/ui/border-beam";
import AnimationContainer from "@/components/global/animation-container";
import MaxWidthWrapper from "@/components/global/max-width-wrapper";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28">
      {/* Halo lumineux d'arrière-plan */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-brand-royal/15 dark:bg-brand-royal/20 rounded-full blur-[100px] -z-10 pointer-events-none" />

      <MaxWidthWrapper>
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto">
          {/* Badge animé */}
          {/* <AnimationContainer delay={0.1}>
            <div className="flex items-center justify-center">
              <MagicBadge title="Studio Digital & Ingénierie Logicielle" />
            </div>
          </AnimationContainer> */}

          {/* Titre principal */}
          <AnimationContainer delay={0.2}>
            <h1 className="mt-8 text-4xl sm:text-6xl lg:text-7xl font-bold font-heading tracking-tight text-foreground !leading-[1.12]">
              Des solutions numériques pour un{" "}
              <span className="text-gradient inline-block">
                avenir connecté
              </span>
            </h1>
          </AnimationContainer>

          {/* Sous-titre */}
          <AnimationContainer delay={0.3}>
            <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto font-normal leading-relaxed">
              NUMEO conçoit et développe vos applications web et mobiles sur
              mesure, alliant performance technique, design moderne et
              évolutivité pérenne.
            </p>
          </AnimationContainer>

          {/* Boutons d'action */}
          <AnimationContainer delay={0.4}>
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto gap-2 text-base px-7 bg-brand-gradient text-white hover:opacity-95 shadow-lg shadow-brand-royal/25 border-0"
              >
                <Link href="/contact">
                  Démarrer un projet
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full sm:w-auto gap-2 text-base px-7"
              >
                <Link href="/portfolio">
                  <FolderKanban className="h-4 w-4 text-primary" />
                  Voir nos réalisations
                </Link>
              </Button>
            </div>
          </AnimationContainer>

          {/* Points de réassurance rapides */}
          <AnimationContainer delay={0.5}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>Développement sur mesure</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>Technologies modernes & scalables</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>Accompagnement continu</span>
              </div>
            </div>
          </AnimationContainer>

          {/* Mockup interactif avec BorderBeam */}
          <AnimationContainer delay={0.6} className="mt-14 w-full">
            <div className="relative mx-auto rounded-2xl border border-border/70 bg-card/60 p-3 sm:p-4 backdrop-blur-xl shadow-2xl">
              <BorderBeam size={280} duration={14} delay={0} />

              <div className="rounded-xl border border-border/60 bg-muted/30 p-6 sm:p-8 text-left">
                {/* Barre supérieure de fenêtre d'application */}
                <div className="flex items-center justify-between pb-4 border-b border-border/40">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-red-500/80" />
                    <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
                    <span className="h-3 w-3 rounded-full bg-green-500/80" />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">
                    numeo-platform.app
                  </span>
                  <div className="w-12" />
                </div>

                {/* Contenu visuel simulé de l'application */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6">
                  <div className="rounded-lg bg-card/80 border border-border/60 p-4 space-y-2.5 relative">
                    <div className="h-2 w-16 bg-primary/40 rounded" />
                    <div className="h-max w-24 bg-primary/20 rounded font-medium text-sm flex items-center px-2 py-1 ">
                      TeramaFlix
                    </div>
                    <div className="h-2 w-full bg-muted rounded" />
                    <div className="h-2 w-3/4 bg-muted rounded" />
                    <MonitorCog className="absolute top-1 right-1  size-16 text-muted-foreground/40 opacity-40" />
                  </div>

                  <div className="rounded-lg bg-card/80 border border-border/60 p-4 space-y-2.5 relative">
                    <div className="h-2 w-16 bg-blue-500/40 rounded" />
                    <div className="h-max w-32 bg-primary/20 rounded font-medium text-sm flex items-center px-2 py-1 ">
                      Gestion des cabinets d'avocats
                    </div>
                    <div className="h-2 w-full bg-muted rounded" />
                    <div className="h-2 w-4/5 bg-muted rounded" />
                    <MonitorCog className="absolute top-1 right-1  size-16 text-muted-foreground/40 opacity-40" />
                  </div>

                  <div className="rounded-lg bg-card/80 border border-border/60 p-4 space-y-2.5 relative">
                    <div className="h-2 w-16 bg-cyan-500/40 rounded" />
                    <div className="h-max w-24 bg-primary/20 rounded font-medium text-sm flex items-center px-2 py-1 ">
                      Réservation en ligne
                    </div>
                    <div className="h-2 w-full bg-muted rounded" />
                    <div className="h-2 w-2/3 bg-muted rounded" />
                    <MonitorCog className="absolute top-1 right-1  size-16 text-muted-foreground/40 opacity-40" />
                  </div>
                </div>
              </div>
            </div>
          </AnimationContainer>
        </div>
      </MaxWidthWrapper>
    </section>
  );
}
