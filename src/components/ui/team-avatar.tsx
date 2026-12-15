"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface TeamAvatarProps {
  src?: string;
  name: string;
  className?: string;
}

function getInitials(name: string): string {
  const parts = name
    .replace(/[^a-zA-ZÀ-ÿ\s-]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (parts.length === 0) return "N";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function TeamAvatar({ src, name, className }: TeamAvatarProps) {
  const [hasError, setHasError] = useState(false);

  const isValidImage =
    Boolean(src) &&
    !src?.includes("placeholder") &&
    !hasError;

  const initials = getInitials(name);

  return (
    <div
      className={cn(
        "relative inline-flex rounded-full p-[3px] bg-gradient-to-tr from-brand-blue via-brand-indigo to-brand-violet shadow-lg shadow-brand-royal/15 transition-transform duration-300 group-hover:scale-[1.03]",
        className
      )}
    >
      <Avatar className="h-32 w-32 sm:h-36 sm:w-36 border-[3px] border-background bg-muted">
        {isValidImage && src ? (
          <Image
            src={src}
            alt={name}
            fill
            sizes="(max-width: 640px) 128px, 144px"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            onError={() => setHasError(true)}
          />
        ) : (
          <AvatarFallback className="bg-gradient-to-br from-brand-blue/15 via-brand-indigo/15 to-brand-violet/20 text-primary font-heading text-2xl sm:text-3xl font-bold tracking-wider">
            {initials}
          </AvatarFallback>
        )}
      </Avatar>
    </div>
  );
}
