import { Testimonial } from "@/types";

/**
 * Structure de données pour les avis / témoignages clients.
 * ATTENTION : Les entrées ci-dessous sont des exemples de structure (placeholders).
 * Aucun faux témoignage n'est inventé ni présenté comme réel.
 * Remplacer par des retours clients authentiques dès qu'ils sont disponibles.
 */
export const testimonials: Testimonial[] = [
  {
    id: "temoignage-placeholder-1",
    author: "Client Partenaire", // TODO: remplacer par le nom du client réel
    role: "Directeur des Opérations", // TODO: remplacer par le poste réel
    company: "Entreprise Partenaire", // TODO: remplacer par le nom de l'entreprise réelle
    content:
      "Témoignage client en attente de recueil. NUMEO met l'accent sur la qualité technique, la réactivité et l'accompagnement personnalisé.",
    avatar: "/assets/avatar-placeholder.png", // TODO: remplacer
    rating: 5,
    isPlaceholder: true, // TODO: passer à false dès confirmation
  },
  {
    id: "temoignage-placeholder-2",
    author: "Responsable Projet", // TODO: remplacer par le nom du client réel
    role: "Chef de projet Digital", // TODO: remplacer par le poste réel
    company: "Organisation Cliente", // TODO: remplacer par le nom de l'entreprise réelle
    content:
      "Témoignage client en attente de recueil. Une équipe rigoureuse dans la livraison des applications et la tenue des délais.",
    avatar: "/assets/avatar-placeholder.png", // TODO: remplacer
    rating: 5,
    isPlaceholder: true, // TODO: passer à false dès confirmation
  },
];
