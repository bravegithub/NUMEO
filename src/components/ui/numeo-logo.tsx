"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface NumeoLogoProps {
  className?: string;
  width?: number;
  height?: number;
  variant?: "full" | "symbol";
  imageUrl?: string;
}

export function NumeoLogo({
  className,
  width = 150,
  height = 38,
  variant = "full",
  imageUrl = "",
}: NumeoLogoProps) {
  const [pngAvailable, setPngAvailable] = useState<boolean | null>(null);

  // Teste si l'une des images fournies est présente
  useEffect(() => {
    const img = new window.Image();
    img.src = "/images/Numeo-nbg.png";
    img.onload = () => setPngAvailable(true);
    img.onerror = () => setPngAvailable(false);
  }, []);

  if (variant === "symbol") {
    return (
      <div
        className={cn(
          "relative flex items-center justify-center shrink-0",
          className,
        )}
      >
        <Image
          src="/images/Hexa_Electron_nbg.png"
          alt="NUMEO Logo Symbole"
          width={width}
          height={height}
          className="h-auto w-auto object-contain"
          priority
        />
      </div>
    );
  }

  // Si le PNG fourni par l'utilisateur est chargé, on l'affiche avec adaptation mode sombre
  if (pngAvailable) {
    return (
      <div
        className={cn(
          "relative flex items-center shrink-0 transition-transform duration-200 group-hover:scale-105",
          // En mode sombre : carte blanche arrondie subtile avec ombre douce pour garantir la lisibilité du logo sur fond blanc
          // "dark:bg-white dark:px-2 dark:py-1 dark:rounded-lg dark:shadow-sm",
          className,
        )}
      >
        <Image
          src={imageUrl}
          alt="NUMEO - Solutions numériques"
          width={width}
          height={height}
          className="h-auto w-auto object-contain"
          priority
        />
      </div>
    );
  }

  // Version vectorielle SVG avec texte réactif au thème (texte noir en clair, texte blanc en sombre)
  return (
    <div
      className={cn(
        "relative flex items-center gap-2.5 shrink-0 text-foreground transition-transform duration-200 group-hover:scale-105",
        className,
      )}
    >
      <svg
        width={width}
        height={height}
        viewBox="0 0 320 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-9 w-auto select-none"
      >
        <defs>
          <linearGradient
            id="numeo-nav-grad"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#1460AD" />
            <stop offset="50%" stopColor="#4650A2" />
            <stop offset="100%" stopColor="#702F92" />
          </linearGradient>
        </defs>

        {/* Hexagone */}
        <g transform="translate(6, 8)">
          <path
            d="M32 4 L58 19 L58 49 L32 64 L6 49 L6 19 Z"
            stroke="url(#numeo-nav-grad)"
            strokeWidth="3.5"
            fill="none"
            strokeLinejoin="round"
          />

          {/* Globe */}
          <circle
            cx="32"
            cy="34"
            r="17"
            stroke="url(#numeo-nav-grad)"
            strokeWidth="2"
            fill="none"
            opacity="0.9"
          />
          <ellipse
            cx="32"
            cy="34"
            rx="8.5"
            ry="17"
            stroke="url(#numeo-nav-grad)"
            strokeWidth="1.6"
            fill="none"
            opacity="0.8"
          />
          <line
            x1="15"
            y1="34"
            x2="49"
            y2="34"
            stroke="url(#numeo-nav-grad)"
            strokeWidth="1.6"
            opacity="0.8"
          />
          <path
            d="M19 25 Q32 28 45 25"
            stroke="url(#numeo-nav-grad)"
            strokeWidth="1.2"
            fill="none"
            opacity="0.7"
          />
          <path
            d="M19 43 Q32 40 45 43"
            stroke="url(#numeo-nav-grad)"
            strokeWidth="1.2"
            fill="none"
            opacity="0.7"
          />

          {/* Nœuds connectés */}
          <circle cx="32" cy="17" r="2.5" fill="#1460AD" />
          <circle cx="49" cy="34" r="2.5" fill="#4650A2" />
          <circle cx="32" cy="51" r="2.5" fill="#702F92" />
          <circle cx="15" cy="34" r="2.5" fill="#2D59A8" />
          <circle cx="32" cy="34" r="3" fill="url(#numeo-nav-grad)" />
        </g>

        {/* Texte NUMEO (hérite de currentColor : noir en light mode, blanc en dark mode) */}
        <g transform="translate(86, 52)">
          <text
            fontFamily="var(--font-heading), system-ui, sans-serif"
            fontSize="34"
            fontWeight="800"
            letterSpacing="2"
            fill="currentColor"
          >
            NUMEO
          </text>
          {/* Point dégradé signature */}
          <circle cx="144" cy="-8" r="4.5" fill="url(#numeo-nav-grad)" />
        </g>
      </svg>
    </div>
  );
}

export default NumeoLogo;
