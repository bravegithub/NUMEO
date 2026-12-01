"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig } from "@/lib";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";
import { NumeoLogo } from "@/components/ui/numeo-logo";

export const NAV_ITEMS = [
  { label: "Accueil", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Réalisations", href: "/portfolio" },
  { label: "À propos", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 inset-x-0 w-full z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border/60 bg-background/85 backdrop-blur-xl shadow-sm"
          : "bg-transparent border-b border-transparent",
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo NUMEO */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group focus:outline-none "
          aria-label={siteConfig.name}
        >
          <NumeoLogo width={100} height={10} imageUrl="/images/Numeo-nbg.png" />
        </Link>

        {/* Liens Desktop */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3.5 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-muted/50"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions Desktop */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <Button
            asChild
            size="sm"
            className="gap-2 font-medium bg-brand-gradient text-white hover:opacity-95 shadow-md shadow-brand-royal/20 border-0"
          >
            <Link href="/contact">
              Démarrer un projet
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Menu Mobile */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Ouvrir le menu de navigation"
                className="text-foreground"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-full sm:max-w-xs flex flex-col justify-between p-6 bg-background/95 backdrop-blur-xl border-border/80"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-border/60">
                  <NumeoLogo width={130} height={32} />
                </div>

                <nav className="flex flex-col space-y-1">
                  {NAV_ITEMS.map((item) => (
                    <SheetClose asChild key={item.href}>
                      <Link
                        href={item.href}
                        className="px-3 py-2.5 text-base font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 rounded-lg transition-colors"
                      >
                        {item.label}
                      </Link>
                    </SheetClose>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-border/60 space-y-3">
                <SheetClose asChild>
                  <Button
                    asChild
                    className="w-full gap-2 bg-brand-gradient text-white hover:opacity-95 shadow-md border-0"
                  >
                    <Link href="/contact">
                      Démarrer un projet
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </SheetClose>
                <p className="text-xs text-center text-muted-foreground">
                  {siteConfig.slogan}
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
