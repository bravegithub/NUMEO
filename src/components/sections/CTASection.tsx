"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LampContainer } from "@/components/ui/lamp";
import AnimationContainer from "@/components/global/animation-container";
import { siteConfig } from "@/lib/constants";

export function CTASection() {
  return (
    <section id="contact" className="relative w-full overflow-hidden pt-10">
      <AnimationContainer delay={0.1}>
        <LampContainer className="max-w-4xl mx-auto">
          <div className="flex flex-col items-center justify-center relative w-full  text-center px-4">
            <span className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-brand-royal/15 text-brand-royal dark:text-brand-blue border border-brand-royal/30 mb-4">
              Lançons votre projet
            </span>

            <h2 className="bg-gradient-to-b from-foreground to-foreground/70 py-2 bg-clip-text text-center text-3xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight text-transparent mt-2">
              Prêt à concrétiser votre vision numérique ?
            </h2>

            <p className="text-muted-foreground mt-4 sm:mt-6 max-w-xl mx-auto text-base sm:text-lg leading-relaxed font-normal">
              Que vous ayez un cahier des charges précis ou une idée à
              structurer, notre équipe vous accompagne dès la première étape
              pour concevoir votre application sur mesure.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto gap-2 px-8 bg-brand-gradient text-white hover:opacity-95 shadow-xl shadow-brand-royal/30 border-0"
              >
                <Link href="/contact">
                  Échanger sur votre projet
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full sm:w-auto gap-2 px-6"
              >
                <a href={`mailto:${siteConfig.contact.email}`}>
                  <Mail className="h-4 w-4 text-primary" />
                  {siteConfig.contact.email}
                </a>
              </Button>
            </div>
          </div>
        </LampContainer>
      </AnimationContainer>
    </section>
  );
}
