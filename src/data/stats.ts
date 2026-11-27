import { Stat } from "@/types";

/**
 * Structure de données pour les chiffres clés / statistiques de l'entreprise.
 * N'invente aucun chiffre : les valeurs ci-dessous sont des exemples de démonstration
 * clairement balisés comme placeholders en attente de données réelles confirmées.
 */
export const stats: Stat[] = [
  {
    id: "projets-accompagnes",
    value: "10+", // TODO: remplacer par la statistique réelle
    label: "Projets accompagnés",
    description: "Solutions web, mobiles et plateformes sur-mesure déployées",
    isPlaceholder: true, // TODO: passer à false après validation
  },
  {
    id: "disponibilite-support",
    value: "99.9%", // TODO: remplacer par la statistique réelle
    label: "Disponibilité des services",
    description: "Engagement sur la stabilité et le suivi de vos infrastructures",
    isPlaceholder: true, // TODO: passer à false après validation
  },
];
