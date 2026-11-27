"use server";

import { contactSchema } from "@/lib/validations/contact";
import { ContactResponse } from "@/types";

export async function submitContactAction(
  formData: unknown
): Promise<ContactResponse> {
  try {
    // 1. Validation serveur stricte avec Zod
    const parsed = contactSchema.safeParse(formData);

    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message || "Données invalides.";
      return {
        success: false,
        message: firstError,
        error: firstError,
      };
    }

    const data = parsed.data;

    // 2. Protection Anti-spam Honeypot
    // Si le champ caché a été rempli par un robot, on feint le succès sans rien envoyer
    if (data.honeypot && data.honeypot.trim().length > 0) {
      console.warn("[ANTI-SPAM] Tentative de soumission bot interceptée via honeypot.");
      return {
        success: true,
        message: "Votre message a été transmis avec succès.",
      };
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const recipientEmail = process.env.CONTACT_EMAIL || "contact@numeo.tech";

    // 3. Envoi via Resend si la clé est configurée
    if (resendApiKey) {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: "NUMEO Contact <onboarding@resend.dev>",
          to: [recipientEmail],
          reply_to: data.email,
          subject: `[Nouveau Projet NUMEO] ${data.projectType} - ${data.name}`,
          text: `
Nouveau message reçu depuis le formulaire de contact NUMEO :

Nom: ${data.name}
Email: ${data.email}
Téléphone: ${data.phone || "Non renseigné"}
Type de projet: ${data.projectType}
Budget estimé: ${data.budget || "Non renseigné"}

Message:
${data.message}
          `.trim(),
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("[RESEND ERROR]", errorText);
        return {
          success: false,
          message: "Une erreur est survenue lors de l'envoi de l'email. Veuillez réessayer ou nous contacter directement.",
          error: errorText,
        };
      }

      return {
        success: true,
        message: "Merci ! Votre message a bien été transmis. Notre équipe vous répondra sous 24h ouvrées.",
      };
    }

    // 4. Mode Dev / Hors-ligne (clé Resend non définie)
    // On journalise proprement les informations reçues côté serveur
    console.log("==========================================");
    console.log("[CONTACT NUMEO - MODE LOCAL]");
    console.log(`De : ${data.name} <${data.email}>`);
    console.log(`Téléphone : ${data.phone || "N/A"}`);
    console.log(`Projet : ${data.projectType}`);
    console.log(`Budget : ${data.budget || "N/A"}`);
    console.log("Message :");
    console.log(data.message);
    console.log("==========================================");

    return {
      success: true,
      message: "Message enregistré avec succès ! (Simulation locale : définissez RESEND_API_KEY en production).",
    };
  } catch (err: unknown) {
    console.error("[CONTACT ERROR]", err);
    return {
      success: false,
      message: "Une erreur inattendue est survenue. Veuillez nous contacter directement par email.",
      error: err instanceof Error ? err.message : "Erreur serveur.",
    };
  }
}
