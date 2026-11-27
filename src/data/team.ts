import { TeamMember } from "@/types";

/**
 * Données de l'équipe NUMEO.
 * Les fiches ci-dessous sont des placeholders structurés prêts à être remplacés
 * par les membres réels de l'équipe (fondateurs, développeurs, designers).
 */
export const teamMembers: TeamMember[] = [
  {
    id: "fondateur-tech",
    name: "Direction Technique", // TODO: remplacer par le nom réel
    role: "Lead Architecte & Fondateur", // TODO: remplacer par le poste réel
    bio: "Spécialiste des architectures distribuées, du développement full-stack moderne et du pilotage de projets technologiques sur mesure.",
    avatar: "/assets/avatar-placeholder.png", // TODO: remplacer par la photo réelle
    isPlaceholder: true, // TODO: passer à false
    socials: {
      linkedin: "https://linkedin.com", // TODO: remplacer
      github: "https://github.com", // TODO: remplacer
    },
  },
  {
    id: "lead-uiux",
    name: "Design & Produit", // TODO: remplacer par le nom réel
    role: "Lead UI/UX Designer", // TODO: remplacer par le poste réel
    bio: "Conception d'expériences intuitives, ergonomie applicative et création de design systems évolutifs pour plateformes web et mobiles.",
    avatar: "/assets/avatar-placeholder.png", // TODO: remplacer par la photo réelle
    isPlaceholder: true, // TODO: passer à false
    socials: {
      linkedin: "https://linkedin.com", // TODO: remplacer
    },
  },
  {
    id: "chef-projet",
    name: "Direction des Opérations", // TODO: remplacer par le nom réel
    role: "Chef de Projets Numériques", // TODO: remplacer par le poste réel
    bio: "Coordination des livrables, suivi des exigences métiers et garantie de la conformité méthodologique agile à chaque jalon.",
    avatar: "/assets/avatar-placeholder.png", // TODO: remplacer par la photo réelle
    isPlaceholder: true, // TODO: passer à false
    socials: {
      linkedin: "https://linkedin.com", // TODO: remplacer
    },
  },
];
