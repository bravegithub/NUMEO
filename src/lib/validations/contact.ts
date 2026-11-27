import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string({ required_error: "Le nom est obligatoire." })
    .min(2, "Le nom doit comporter au moins 2 caractères.")
    .max(100, "Le nom ne peut pas dépasser 100 caractères."),
  email: z
    .string({ required_error: "L'adresse email est obligatoire." })
    .email("Veuillez saisir une adresse email valide."),
  phone: z
    .string()
    .max(25, "Le numéro de téléphone est trop long.")
    .optional()
    .or(z.literal("")),
  projectType: z
    .string({ required_error: "Veuillez sélectionner un type de projet." })
    .min(1, "Veuillez sélectionner un type de projet."),
  budget: z.string().optional().or(z.literal("")),
  message: z
    .string({ required_error: "Le message est obligatoire." })
    .min(10, "Votre message doit comporter au moins 10 caractères pour nous permettre de cerner votre besoin.")
    .max(3000, "Le message ne peut pas dépasser 3000 caractères."),
  honeypot: z.string().max(0, "Tentative de spam détectée.").optional().or(z.literal("")),
});

export type ContactSchema = z.infer<typeof contactSchema>;

export const PROJECT_TYPES = [
  "Application web / SaaS",
  "Application mobile (iOS & Android)",
  "Plateforme sur mesure & Logiciel métier",
  "Refonte & Design UI/UX",
  "Conseil stratégique & Architecture",
  "Maintenance, hébergement & support",
  "Autre projet",
] as const;

export const BUDGET_RANGES = [
  "Moins de 5 000 €",
  "5 000 € - 15 000 €",
  "15 000 € - 30 000 €",
  "Plus de 30 000 €",
  "Budget à définir ensemble",
] as const;
