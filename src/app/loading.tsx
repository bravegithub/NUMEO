import React from "react";
import { NumeoLogo } from "@/components/ui/numeo-logo";

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
      <div className="relative flex items-center justify-center">
        {/* Anneau rotatif aux couleurs de la marque */}
        <div className="h-20 w-20 rounded-full border-2 border-brand-royal/20 border-t-brand-royal animate-spin" />
        {/* Symbole central NUMEO */}
        <div className="absolute inset-0 flex items-center justify-center">
          <NumeoLogo variant="symbol" width={32} height={32} />
        </div>
      </div>
      <p className="mt-5 text-sm font-medium text-muted-foreground tracking-wide animate-pulse">
        Chargement de l&apos;expérience NUMEO...
      </p>
    </div>
  );
}
