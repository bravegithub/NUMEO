import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Cpu,
  Layers,
  Image as ImageIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import MagicBadge from "@/components/ui/magic-badge";
import AnimationContainer from "@/components/global/animation-container";
import MaxWidthWrapper from "@/components/global/max-width-wrapper";
import { projects } from "@/data/projects";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata(props: Props) {
  const params = await props.params;
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return { title: "Projet non trouvé" };

  return {
    title: `${project.title} - Étude de cas | NUMEO`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage(props: Props) {
  const params = await props.params;
  const currentIndex = projects.findIndex((p) => p.slug === params.slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = projects[currentIndex];

  // Projets précédent et suivant
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <div className="py-16 md:py-24">
      <MaxWidthWrapper>
        {/* Lien retour */}
        <div className="mb-10">
          <Button asChild variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground">
            <Link href="/portfolio">
              <ArrowLeft className="h-4 w-4" />
              Retour à la liste des projets
            </Link>
          </Button>
        </div>

        {/* Hero du projet */}
        <div className="space-y-6 max-w-4xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
              {project.category}
            </span>
            <span className="text-xs font-mono text-muted-foreground flex items-center gap-1.5 border border-border/60 px-3 py-1 rounded-full">
              <Calendar className="h-3.5 w-3.5" />
              Année : {project.year}
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-6xl font-bold tracking-tight text-foreground">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed font-normal">
            {project.shortDescription}
          </p>
        </div>

        {/* Détails du projet */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-16 pt-12 border-t border-border/60">
          <div className="lg:col-span-2 space-y-14">
            {/* Description détaillée */}
            <div className="space-y-4">
              <h2 className="font-heading text-2xl font-bold text-foreground">
                Contexte & Présentation
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                {project.fullDescription}
              </p>
            </div>

            {/* Problématique & Solution */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl border border-border/70 bg-card/60 space-y-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Le Défi
                </span>
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  Problématique
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.problem}
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-border/70 bg-card/60 space-y-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  L&apos;Ingénierie NUMEO
                </span>
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  Solution Apportée
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Fonctionnalités clés */}
            <div className="space-y-6">
              <h2 className="font-heading text-2xl font-bold text-foreground">
                Fonctionnalités clés développées
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.keyFeatures.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 rounded-xl border border-border/60 bg-muted/20">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground/90 font-medium">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Galerie d'images placeholders */}
            <div className="space-y-6">
              <h2 className="font-heading text-2xl font-bold text-foreground flex items-center gap-2">
                <ImageIcon className="h-5 w-5 text-primary" />
                Aperçu visuel de la plateforme
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {(project.galleryImages || [
                  { url: "/assets/placeholder-1.svg", caption: "Vue principale de l'interface" },
                  { url: "/assets/placeholder-2.svg", caption: "Module de gestion et paramétrage" },
                ]).map((img, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-border/70 bg-card/60 overflow-hidden flex flex-col justify-between"
                  >
                    <div className="h-44 bg-gradient-to-br from-muted via-primary/5 to-muted/50 flex flex-col items-center justify-center p-6 text-center">
                      <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-2">
                        <Layers className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-mono text-muted-foreground">
                        {project.slug}-apercu-0{idx + 1}.png
                      </span>
                    </div>
                    <div className="p-4 border-t border-border/60 bg-muted/20 text-xs text-muted-foreground font-medium">
                      {img.caption}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar technique */}
          <div className="space-y-6">
            <div className="p-7 rounded-2xl border border-border/70 bg-card/60 space-y-6 sticky top-24">
              <h3 className="font-heading text-lg font-semibold text-foreground flex items-center gap-2">
                <Cpu className="h-5 w-5 text-primary" />
                Stack technologique
              </h3>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, idx) => (
                  <Badge key={idx} variant="secondary" className="text-xs py-1 px-2.5">
                    {tech}
                  </Badge>
                ))}
              </div>

              <div className="pt-6 border-t border-border/60 space-y-4">
                <h4 className="text-sm font-semibold text-foreground">
                  Un projet similaire à construire ?
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Faites appel à notre savoir-faire pour concevoir une architecture performante et sur mesure.
                </p>
                <Button asChild className="w-full gap-2">
                  <Link href="/contact">
                    Demander une consultation
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Projet Précédent / Suivant */}
        <div className="mt-20 pt-12 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-6">
          {prevProject ? (
            <Link
              href={`/portfolio/${prevProject.slug}`}
              className="group flex flex-col items-start gap-1 p-4 rounded-xl border border-border/60 hover:border-primary/50 transition-colors w-full sm:w-auto"
            >
              <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                Projet précédent
              </span>
              <span className="font-heading font-semibold text-foreground group-hover:text-primary transition-colors">
                {prevProject.title}
              </span>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}

          {nextProject ? (
            <Link
              href={`/portfolio/${nextProject.slug}`}
              className="group flex flex-col items-end gap-1 p-4 rounded-xl border border-border/60 hover:border-primary/50 transition-colors w-full sm:w-auto ml-auto"
            >
              <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                Projet suivant
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
              <span className="font-heading font-semibold text-foreground group-hover:text-primary transition-colors">
                {nextProject.title}
              </span>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}
        </div>
      </MaxWidthWrapper>
    </div>
  );
}
