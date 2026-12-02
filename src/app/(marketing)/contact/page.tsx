"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  AlertCircle,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import MagicBadge from "@/components/ui/magic-badge";
import AnimationContainer from "@/components/global/animation-container";
import MaxWidthWrapper from "@/components/global/max-width-wrapper";
import { siteConfig } from "@/lib/constants";
import {
  contactSchema,
  ContactSchema,
  PROJECT_TYPES,
  BUDGET_RANGES,
} from "@/lib/validations/contact";
import { submitContactAction } from "@/actions/contact";
import { toast } from "sonner";

export default function ContactPage() {
  const [serverSuccess, setServerSuccess] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactSchema>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      projectType: "",
      budget: "",
      message: "",
      honeypot: "",
    },
  });

  const onSubmit = async (values: ContactSchema) => {
    try {
      const result = await submitContactAction(values);

      if (result.success) {
        setServerSuccess(result.message);
        toast.success(result.message);
        reset();
      } else {
        toast.error(result.message || "Une erreur est survenue.");
      }
    } catch (err) {
      toast.error("Impossible de contacter le serveur. Veuillez réessayer.");
    }
  };

  return (
    <div className="py-16 md:py-24">
      <MaxWidthWrapper>
        {/* En-tête */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
          <AnimationContainer delay={0.1}>
            <MagicBadge title="Contact & Devis" />
          </AnimationContainer>

          <AnimationContainer delay={0.2}>
            <h1 className="mt-6 text-3xl sm:text-5xl font-bold font-heading tracking-tight text-foreground">
              Donnons vie à votre projet ensemble
            </h1>
          </AnimationContainer>

          <AnimationContainer delay={0.3}>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              Partagez-nous vos objectifs, vos contraintes et vos délais. Notre
              équipe technique étudie votre demande et vous répond sous 24 à 48
              heures ouvrées.
            </p>
          </AnimationContainer>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-6xl mx-auto">
          {/* Colonne Coordonnées (5 colonnes) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 sm:p-8 rounded-2xl border border-border/70 bg-card/60 backdrop-blur-sm space-y-7 shadow-sm">
              <h2 className="font-heading text-xl font-semibold text-foreground">
                Coordonnées & Disponibilités
              </h2>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground block font-medium">
                      Adresse Email
                    </span>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="font-medium text-foreground hover:text-primary transition-colors break-all"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground block font-medium">
                      Téléphone
                    </span>
                    <a
                      href={`tel:${siteConfig.contact.phone}`}
                      className="font-medium text-foreground hover:text-primary transition-colors"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground block font-medium">
                      Localisation
                    </span>
                    <span className="font-medium text-foreground">
                      {siteConfig.contact.address}, {siteConfig.contact.city}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground block font-medium">
                      Horaires d&apos;ouverture
                    </span>
                    <span className="font-medium text-foreground">
                      Du lundi au vendredi &mdash; 9h00 à 18h00
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-border/50 space-y-2 text-xs text-muted-foreground">
                <p>
                  <strong>Confidentialité garantie :</strong> toutes les données
                  partagées font l&apos;objet d&apos;un accord tacite de
                  non-divulgation.
                </p>
              </div>
            </div>
          </div>

          {/* Colonne Formulaire (7 colonnes) */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-9 rounded-2xl border border-border/70 bg-card/60 backdrop-blur-sm shadow-sm">
              {serverSuccess ? (
                <div className="py-12 flex flex-col items-center text-center space-y-4">
                  <div className="h-16 w-16 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                    <CheckCircle className="h-8 w-8" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-foreground">
                    Demande transmise avec succès !
                  </h3>
                  <p className="text-sm text-muted-foreground max-w-md">
                    {serverSuccess}
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => setServerSuccess(null)}
                  >
                    Envoyer une autre demande
                  </Button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-5"
                  noValidate
                >
                  {/* Champ Honeypot caché anti-spam */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="honeypot">
                      Ne pas remplir ce champ si vous êtes humain
                    </label>
                    <input
                      id="honeypot"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      {...register("honeypot")}
                    />
                  </div>

                  {/* Nom & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="name">Nom complet *</Label>
                      <Input
                        id="name"
                        placeholder="Ex: Jean Dupont"
                        {...register("name")}
                        className={
                          errors.name
                            ? "border-destructive focus-visible:ring-destructive"
                            : ""
                        }
                      />
                      {errors.name && (
                        <p className="text-xs text-destructive flex items-center gap-1 mt-1">
                          <AlertCircle className="h-3 w-3" />
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="email">Adresse email *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="jean@entreprise.com"
                        {...register("email")}
                        className={
                          errors.email
                            ? "border-destructive focus-visible:ring-destructive"
                            : ""
                        }
                      />
                      {errors.email && (
                        <p className="text-xs text-destructive flex items-center gap-1 mt-1">
                          <AlertCircle className="h-3 w-3" />
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Téléphone & Type de projet */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="phone">Téléphone (facultatif)</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+33 6 00 00 00 00"
                        {...register("phone")}
                      />
                      {errors.phone && (
                        <p className="text-xs text-destructive flex items-center gap-1 mt-1">
                          <AlertCircle className="h-3 w-3" />
                          {errors.phone.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="projectType">Type de projet *</Label>
                      <select
                        id="projectType"
                        {...register("projectType")}
                        className={`flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                          errors.projectType
                            ? "border-destructive focus-visible:ring-destructive"
                            : "border-input"
                        }`}
                      >
                        <option value="">Sélectionnez un domaine...</option>
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      {errors.projectType && (
                        <p className="text-xs text-destructive flex items-center gap-1 mt-1">
                          <AlertCircle className="h-3 w-3" />
                          {errors.projectType.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Budget estimé */}
                  <div className="space-y-1.5">
                    <Label htmlFor="budget">
                      Enveloppe budgétaire indicative (facultatif)
                    </Label>
                    <select
                      id="budget"
                      {...register("budget")}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <option value="">
                        Sélectionnez une tranche budgétaire...
                      </option>
                      {BUDGET_RANGES.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <Label htmlFor="message">
                      Description de votre besoin *
                    </Label>
                    <Textarea
                      id="message"
                      rows={5}
                      placeholder="Expliquez-nous vos objectifs, les fonctionnalités désirées et vos échéances cibles..."
                      {...register("message")}
                      className={
                        errors.message
                          ? "border-destructive focus-visible:ring-destructive"
                          : ""
                      }
                    />
                    {errors.message && (
                      <p className="text-xs text-destructive flex items-center gap-1 mt-1">
                        <AlertCircle className="h-3 w-3" />
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full gap-2"
                  >
                    {isSubmitting ? (
                      "Transmission en cours..."
                    ) : (
                      <>
                        Envoyer ma demande de projet
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </MaxWidthWrapper>
    </div>
  );
}
