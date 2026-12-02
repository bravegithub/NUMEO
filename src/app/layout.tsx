import type { Metadata, Viewport } from "next";
import { Navbar, Footer } from "@/components/layout";
import { Providers } from "@/components";
import { Toaster } from "@/components/ui/sonner";
import { JsonLd } from "@/components/global/json-ld";
import "@/styles/globals.css";
import { aeonik, inter } from "@/utils/constants/fonts";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/constants";

export const viewport: Viewport = {
  themeColor: "#2D59A8",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} - ${siteConfig.slogan}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "NUMEO",
    "solutions numériques",
    "développement web",
    "développement mobile",
    "UI/UX design",
    "applications web",
    "conseil digital",
    "maintenance",
    "création site web",
    "plateformes sur mesure",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteConfig.url,
    title: `${siteConfig.name} - ${siteConfig.slogan}`,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - Solutions numériques pour un avenir connecté`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} - ${siteConfig.slogan}`,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className="scroll-smooth"
      data-scroll-behavior="smooth"
    >
      <body
        className={cn(
          "min-h-screen bg-background text-foreground antialiased font-default overflow-x-hidden flex flex-col",
          aeonik.variable,
          inter.variable,
        )}
      >
        <JsonLd />
        <Providers>
          <Navbar />
          <main className="flex-1 w-full relative">{children}</main>
          <Footer />
          <Toaster richColors position="top-right" />
        </Providers>
      </body>
    </html>
  );
}
