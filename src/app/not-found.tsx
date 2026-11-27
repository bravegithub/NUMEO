import React from "react";
import Link from "next/link";
import { ArrowLeft, Home, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NumeoLogo } from "@/components/ui/numeo-logo";

export default function NotFound() {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-[70vh] px-4 py-20 text-center">
      {/* Halo d'ambiance avec les couleurs de marque */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-royal/10 dark:bg-brand-royal/15 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="mb-6">
        <NumeoLogo width={160} height={42} />
      </div>

      <span className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-brand-royal/10 text-brand-royal dark:text-brand-blue border border-brand-royal/20">
        Erreur 404
      </span>

      <h1 className="font-heading text-4xl sm:text-6xl font-bold tracking-tight text-foreground mt-6">
        Page introuvable
      </h1>

      <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-md mx-auto leading-relaxed">
        La ressource que vous recherchez semble avoir été déplacée, supprimée ou n&apos;a jamais existé.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
        <Button asChild className="gap-2 bg-brand-gradient text-white hover:opacity-95 shadow-md border-0">
          <Link href="/">
            <Home className="h-4 w-4" />
            Retour à l&apos;accueil
          </Link>
        </Button>
        <Button asChild variant="outline" className="gap-2 border-border/80">
          <Link href="/contact">
            <MessageSquare className="h-4 w-4" />
            Nous contacter
          </Link>
        </Button>
      </div>
    </div>
  );
}
