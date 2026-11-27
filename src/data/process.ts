import { ProcessStep } from "@/types";
import {
  Search,
  Layers,
  Sparkles,
  Terminal,
  Rocket,
} from "lucide-react";

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Découverte",
    description:
      "Échange approfondi pour comprendre vos objectifs métiers, vos cibles utilisateurs et les exigences techniques spécifiques à votre projet.",
    icon: Search,
    deliverables: [
      "Atelier de cadrage initial",
      "Définition du périmètre fonctionnel",
      "Recommandations préliminaires",
    ],
  },
  {
    step: 2,
    title: "Conception",
    description:
      "Élaboration de l'architecture technique, modélisation des données et définition des flux d'écrans pour poser des bases saines et évolutives.",
    icon: Layers,
    deliverables: [
      "Spécifications techniques et fonctionnelles",
      "Arborescence et cartographie des parcours",
      "Sélection des technologies adaptées",
    ],
  },
  {
    step: 3,
    title: "Design",
    description:
      "Création de maquettes graphiques sur-mesure et de prototypes interactifs illustrant fidèlement l'interface et l'expérience utilisateur finale.",
    icon: Sparkles,
    deliverables: [
      "Maquettes haute fidélité (Desktop & Mobile)",
      "Prototype navigable cliquable",
      "Guide de styles et composants UI",
    ],
  },
  {
    step: 4,
    title: "Développement",
    description:
      "Programmation selon les meilleurs standards de qualité : code modulaire, typé, tests continus et revues régulières de l'avancement.",
    icon: Terminal,
    deliverables: [
      "Développement Frontend & Backend",
      "Intégration des APIs et bases de données",
      "Environnement de pré-production pour vos tests",
    ],
  },
  {
    step: 5,
    title: "Déploiement & Suivi",
    description:
      "Mise en production sécurisée, configuration des serveurs, formation à l'administration et accompagnement technique continu.",
    icon: Rocket,
    deliverables: [
      "Mise en ligne et monitoring de performance",
      "Documentation de prise en main",
      "Suivi post-lancement et maintenance continue",
    ],
  },
];
