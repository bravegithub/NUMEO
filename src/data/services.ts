import { Service } from "@/types";
import {
  Code2,
  Smartphone,
  Palette,
  Cpu,
  Compass,
  Headphones,
} from "lucide-react";

export const services: Service[] = [
  {
    id: "dev-web",
    title: "Développement Web",
    shortDescription:
      "Conception et développement de sites vitrines modernes, plateformes SaaS et portails web performants, sécurisés et optimisés pour le référencement.",
    icon: Code2,
    features: [
      "Applications web modernes (Next.js, React)",
      "Architecture responsive et performances optimales",
      "Optimisation SEO et accessibilité",
      "Intégration d'APIs et services tiers",
    ],
    detailedDescription:
      "Nous développons des plateformes web sur mesure conçues pour offrir une vitesse d'affichage instantanée, une expérience utilisateur fluide et une sécurité sans compromis. Du site corporate haut de gamme au SaaS métier complexe, nos réalisations tirent parti de l'écosystème React et Next.js.",
    benefits: [
      "Temps de chargement minimisés pour maximiser la conversion",
      "Code structuré, maintenable et évolutif",
      "Prise en charge intégrale du référencement naturel (SEO technique)",
      "Connexion sécurisée avec vos outils et bases de données",
    ],
    technologies: [
      "Next.js (App Router)",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "PostgreSQL",
    ],
  },
  {
    id: "dev-mobile",
    title: "Développement Mobile",
    shortDescription:
      "Création d'applications mobiles intuitives et réactives pour iOS et Android, offrant une expérience utilisateur fluide et native.",
    icon: Smartphone,
    features: [
      "Applications cross-platform (React Native / Flutter)",
      "Expérience utilisateur fluide et ergonomique",
      "Synchronisation de données en temps réel",
      "Publication et suivi sur les stores (App Store & Google Play)",
    ],
    detailedDescription:
      "Nous accompagnons les porteurs de projets dans la conception d'applications mobiles robustes et engageantes. Grâce aux technologies multiplateformes modernes, nous mutualisons le code pour accélérer les délais de mise sur le marché tout en assurant une fluidité équivalente au natif.",
    benefits: [
      "Déploiement simultané sur iOS et Android",
      "Fonctionnement hors-ligne et synchronisation transparente",
      "Gestion des notifications push et géolocalisation",
      "Prise en charge complète de la validation sur les stores",
    ],
    technologies: [
      "React Native",
      "Flutter",
      "Expo",
      "iOS / Swift",
      "Android / Kotlin",
    ],
  },
  {
    id: "ui-ux-design",
    title: "Conception UI/UX",
    shortDescription:
      "Design d'interfaces graphiques modernes et parcours utilisateurs centrés sur l'engagement, l'efficacité et la clarté visuelle.",
    icon: Palette,
    features: [
      "Recherche utilisateur et parcours client",
      "Wireframing et prototypage interactif (Figma)",
      "Design systems complets et évolutifs",
      "Tests d'utilisabilité et optimisation de conversion",
    ],
    detailedDescription:
      "Une interface réussie combine clarté fonctionnelle et impact visuel. Notre démarche centrée utilisateur commence par la compréhension des usages réels afin de dessiner des parcours simples, des maquettes interactives haute fidélité et un design system harmonieux.",
    benefits: [
      "Adoption rapide de l'outil par vos utilisateurs finaux",
      "Réduction des frictions dans les parcours de conversion",
      "Identité visuelle moderne et distinctive",
      "Livrables prêts pour les développeurs (spécifications précises)",
    ],
    technologies: [
      "Figma",
      "Design Systems",
      "Prototypage interactif",
      "Tests utilisateurs",
    ],
  },
  {
    id: "solutions-sur-mesure",
    title: "Solutions Sur Mesure",
    shortDescription:
      "Développement d'outils métiers personnalisés adaptés aux processus internes et aux défis spécifiques de votre organisation.",
    icon: Cpu,
    features: [
      "Logiciels de gestion interne et tableaux de bord",
      "Automatisation des flux opérationnels",
      "Bases de données structurées et sécurisées",
      "Interopérabilité avec vos outils existants",
    ],
    detailedDescription:
      "Lorsque les logiciels du commerce ne correspondent plus à vos contraintes, nous concevons votre outil métier de bout en bout. Nous modélisons vos règles d'affaires pour créer des tableaux de bord, des espaces clients ou des applications de gestion d'équipe sur mesure.",
    benefits: [
      "Suppression des ressaisies manuelles et gain de temps",
      "Centralisation des données stratégiques en un seul endroit",
      "Évolutivité garantie selon les besoins futurs de votre activité",
      "Contrôle total sur vos données et votre propriété intellectuelle",
    ],
    technologies: [
      "Architecture modulaire",
      "REST & GraphQL APIs",
      "Bases SQL / NoSQL",
      "Tableaux de bord analytiques",
    ],
  },
  {
    id: "conseil-digital",
    title: "Conseil & Accompagnement",
    shortDescription:
      "Assistance stratégique et technique pour cadrer vos projets, choisir les meilleures technologies et piloter votre transition digitale.",
    icon: Compass,
    features: [
      "Cadrage de projet et rédaction de spécifications",
      "Choix des architectures technologiques",
      "Audit de performance et de sécurité",
      "Accompagnement méthodologique agile",
    ],
    detailedDescription:
      "La réussite d'un produit numérique dépend d'abord de la clarté de sa feuille de route. Nous vous aidons à clarifier votre besoin, à estimer la faisabilité technique, à prioriser les fonctionnalités de votre MVP et à faire les bons choix technologiques dès le départ.",
    benefits: [
      "Élimination des risques techniques en amont du développement",
      "Budget maîtrisé grâce à un découpage pragmatique par jalons",
      "Indépendance technique et transfert de compétences",
      "Garantie d'alignement entre stratégie business et choix techniques",
    ],
    technologies: [
      "Audits d'architecture",
      "Méthodologie Agile / Scrum",
      "Spécifications fonctionnelles",
      "Feuilles de route produit",
    ],
  },
  {
    id: "maintenance-support",
    title: "Maintenance & Support",
    shortDescription:
      "Gestion de l'hébergement, mises à jour continues, monitoring et support technique pour garantir la fiabilité de vos solutions au quotidien.",
    icon: Headphones,
    features: [
      "Hébergement infogéré et mise en ligne sécurisée",
      "Maintenance préventive et corrective",
      "Surveillance proactive de la disponibilité",
      "Évolutions fonctionnelles continues",
    ],
    detailedDescription:
      "La vie d'une application commence à son lancement. NUMEO assure l'infogérance de vos serveurs, l'application régulière des correctifs de sécurité, la sauvegarde de vos données et une assistance réactive pour vous apporter une tranquillité d'esprit absolue.",
    benefits: [
      "Disponibilité maximale et monitoring des serveurs 24/7",
      "Mises à jour de sécurité préventives systématiques",
      "Temps de réponse garanti en cas d'incident",
      "Évolutions régulières pour suivre les évolutions de votre métier",
    ],
    technologies: [
      "Cloud Hosting (Vercel, AWS, OVH)",
      "CI/CD automatisé",
      "Monitoring & Alertes temps réel",
      "Sauvegardes automatisées",
    ],
  },
];
