import { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "NUMEO",
  slogan: "Des solutions numériques pour un avenir connecté",
  description:
    "NUMEO accompagne les entreprises dans la conception et le développement d'applications web et mobiles modernes, le design UI/UX, le conseil stratégique et la maintenance de solutions numériques performantes.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ogImage: "/thumbnail.png", // TODO: créer une image 1200x630
  contact: {
    // TODO: remplacer par l'adresse email officielle de NUMEO
    email: "contact@numeotech.com", // TODO: remplacer
    // TODO: remplacer par le numéro de téléphone officiel
    phone: "+257 61 29 11 37", // TODO: remplacer
    // TODO: remplacer par l'adresse postale réelle
    address: "Kamenge, 2e Avenue, n°85", // TODO: remplacer
    city: "Bujumbura", // TODO: remplacer
    country: "Burundi", // TODO: remplacer
  },
  links: {
    // TODO: remplacer par l'URL LinkedIn de l'entreprise
    linkedin: "https://www.linkedin.com/company/numeo", // TODO: remplacer
    // TODO: remplacer par le compte Twitter / X
    twitter: "https://x.com/numeo", // TODO: remplacer
    // TODO: remplacer par le GitHub d'organisation si public
    github: "https://github.com/numeo", // TODO: remplacer
    // TODO: remplacer par la page Facebook éventuelle
    facebook: "https://facebook.com/numeo", // TODO: remplacer
    // TODO: remplacer par le profil Instagram éventuel
    instagram: "https://instagram.com/numeo", // TODO: remplacer
  },
};
