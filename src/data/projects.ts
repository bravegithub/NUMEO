import { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "teramaflix",
    title: "TeramaFlix",
    category: "Plateforme de streaming média",
    shortDescription:
      "Plateforme de diffusion multimédia en ligne permettant le streaming vidéo fluide, la gestion de catalogue de contenus et l'accès multi-écrans.",
    fullDescription:
      "TeramaFlix est une solution complète de streaming vidéo pensée pour offrir aux utilisateurs une lecture continue et haute définition sur le web comme sur mobile. L'infrastructure assure la diffusion adaptative des flux, une navigation intuitive au sein des catalogues de vidéos et un système complet de gestion des abonnements et des profils utilisateurs.",
    problem:
      "Proposer une expérience de visionnage sans latence tout en gérant un large volume de médias audiovisuels, des profils utilisateurs variés et une consommation de bande passante optimisée.",
    solution:
      "Architecture distribuée avec lecteur vidéo optimisé, réseau de distribution de contenu (CDN) pour l'acheminement des flux et interface utilisateur moderne facilitant la découverte de contenus.",
    keyFeatures: [
      "Lecteur vidéo adaptatif avec gestion de résolutions multiples",
      "Catalogue structuré par catégories, genres et recommandations",
      "Gestion des comptes utilisateurs, profils et listes de favoris",
      "Interface responsive adaptée pour desktop, tablette et smartphone",
    ],
    technologies: [
      // TODO: vérifier la stack technique exacte
      "Next.js / React", // TODO: vérifier
      "Node.js", // TODO: vérifier
      "Streaming vidéo HLS / DASH", // TODO: vérifier
      "Tailwind CSS", // TODO: vérifier
      "PostgreSQL", // TODO: vérifier
    ],
    image: "/assets/project-teramaflix-placeholder.svg", // TODO: remplacer par le visuel officiel
    galleryImages: [
      {
        url: "/assets/teramaflix-preview-1.svg",
        caption: "Catalogue et lecteur vidéo adaptatif haute définition",
      },
      {
        url: "/assets/teramaflix-preview-2.svg",
        caption: "Interface utilisateur responsive et découverte de contenus",
      },
      {
        url: "/assets/teramaflix-preview-3.svg",
        caption: "Espace abonné et gestion des listes de lecture",
      },
    ],
    year: "2024",
    link: undefined, // TODO: renseigner si un lien de démonstration ou de production existe
  },
  {
    slug: "juges",
    title: "Juges",
    category: "Application métier & gestion juridique",
    shortDescription:
      "Application métier dédiée à l'organisation, au suivi des dossiers et à la gestion administrative des cabinets de juges et d'acteurs judiciaires.",
    fullDescription:
      "Juges est un logiciel métier conçu pour moderniser et sécuriser la gestion quotidienne des affaires judiciaires. L'application permet de centraliser les pièces de procédure, de planifier les audiences, de suivre les échéances de chaque dossier et de coordonner les actions au sein du cabinet dans le respect strict de la confidentialité.",
    problem:
      "Le traitement des dossiers judiciaires souffre souvent de processus papier fragmentés, d'un manque de traçabilité des pièces et de risques liés aux retards de calendrier.",
    solution:
      "Numérisation sécurisée des flux de travail : registre centralisé des dossiers, alertes sur les échéances procédurales, contrôle d'accès rigoureux et recherche rapide dans les archives.",
    keyFeatures: [
      "Gestion et classement structuré des dossiers et pièces justificatives",
      "Calendrier judiciaire interactif et planification des audiences",
      "Système de notifications et rappels d'échéances légales",
      "Gestion fine des droits d'accès et historique d'audit sécurisé",
    ],
    technologies: [
      // TODO: vérifier la stack technique exacte
      "Next.js / TypeScript", // TODO: vérifier
      "PostgreSQL", // TODO: vérifier
      "ORM Type-Safe (TypeScript)", // TODO: vérifier
      "Tailwind CSS / shadcn/ui", // TODO: vérifier
      "Chiffrement & Sécurité des données", // TODO: vérifier
    ],
    image: "/assets/project-juges-placeholder.svg", // TODO: remplacer par le visuel officiel
    galleryImages: [
      {
        url: "/assets/juges-preview-1.svg",
        caption: "Tableau de bord de suivi des affaires judiciaires",
      },
      {
        url: "/assets/juges-preview-2.svg",
        caption: "Calendrier des audiences et échéancier procédural",
      },
      {
        url: "/assets/juges-preview-3.svg",
        caption: "Fiche dossier et coffre-fort documentaire sécurisé",
      },
    ],
    year: "2024",
    link: undefined, // TODO: renseigner si un lien de démonstration ou de production existe
  },
  {
    slug: "clearsolution",
    title: "ClearSolution",
    category: "Plateforme de réservation & services en ligne",
    shortDescription:
      "Solution web interactive simplifiant la prise de rendez-vous, la planification des créneaux et la gestion des réservations en ligne.",
    fullDescription:
      "ClearSolution est une plateforme moderne permettant aux prestataires de services de rendre leurs créneaux disponibles en ligne et à leurs clients de réserver facilement en quelques clics. Le système intègre la synchronisation d'agendas, la confirmation automatisée par notification et un tableau de bord d'administration pour piloter les disponibilités.",
    problem:
      "La complexité de la gestion manuelle des réservations, les risques de doublons d'agenda et les annulations non anticipées qui impactent l'activité des prestataires.",
    solution:
      "Portail de réservation en libre-service synchronisé en temps réel avec des rappels automatiques et une interface intuitive de gestion des plannings.",
    keyFeatures: [
      "Prise de rendez-vous intuitive en quelques étapes",
      "Synchronisation bidirectionnelle des disponibilités et agendas",
      "Notifications automatiques de confirmation et rappels",
      "Espace d'administration pour la gestion des plages horaires et services",
    ],
    technologies: [
      // TODO: vérifier la stack technique exacte
      "React / Next.js", // TODO: vérifier
      "Node.js", // TODO: vérifier
      "Bases de données relationnelles", // TODO: vérifier
      "Tailwind CSS", // TODO: vérifier
      "API d'envoi d'e-mails & notifications", // TODO: vérifier
    ],
    image: "/assets/project-clearsolution-placeholder.svg", // TODO: remplacer par le visuel officiel
    galleryImages: [
      {
        url: "/assets/clearsolution-preview-1.svg",
        caption: "Module de réservation en ligne et sélection de créneau",
      },
      {
        url: "/assets/clearsolution-preview-2.svg",
        caption: "Tableau de bord prestataire et gestion des disponibilités",
      },
      {
        url: "/assets/clearsolution-preview-3.svg",
        caption: "Suivi des confirmations et notifications automatisées",
      },
    ],
    year: "2023",
    link: undefined, // TODO: renseigner si un lien de démonstration ou de production existe
  },
];
