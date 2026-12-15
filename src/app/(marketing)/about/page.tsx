import React from "react";
import { Target, Eye, Heart, Shield, Code2 } from "lucide-react";
import MagicBadge from "@/components/ui/magic-badge";
import MagicCard from "@/components/ui/magic-card";
import AnimationContainer from "@/components/global/animation-container";
import MaxWidthWrapper from "@/components/global/max-width-wrapper";
import { teamMembers } from "@/data/team";
import { CTASection } from "@/components/sections/CTASection";
import { TeamAvatar } from "@/components/ui/team-avatar";

export const metadata = {
  title: "À propos de NUMEO",
  description:
    "Découvrez l'histoire, la mission, la vision et les valeurs de NUMEO, entreprise dédiée aux solutions numériques connectées.",
};

const values = [
  {
    icon: Target,
    title: "Pragmatisme & Utilité Réelle",
    description:
      "Nous développons des outils qui résolvent de vrais problèmes métiers. Pas d'artifice technologique inutile, chaque fonctionnalité doit servir la rentabilité et le confort des utilisateurs.",
  },
  {
    icon: Shield,
    title: "Rigueur d'Ingénierie & Qualité",
    description:
      "Code propre, typé et documenté. Nous concevons nos applications avec le même niveau d'exigence que des infrastructures critiques pour garantir leur pérennité.",
  },
  {
    icon: Heart,
    title: "Engagement & Partenariat",
    description:
      "Nous nous positionnons comme un allié technique de long terme. La transparence sur les délais, les coûts et les choix techniques guide l'ensemble de nos collaborations.",
  },
  {
    icon: Eye,
    title: "Vision & Anticipation",
    description:
      "Le numérique évolue en permanence. Nous veillons à ce que vos architectures soient taillées pour accueillir sereinement les technologies et usages de demain.",
  },
];

export default function AboutPage() {
  return (
    <div className="py-16 md:py-24">
      <MaxWidthWrapper>
        {/* En-tête */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-20">
          <AnimationContainer delay={0.1}>
            <MagicBadge title="Qui Sommes-Nous" />
          </AnimationContainer>

          <AnimationContainer delay={0.2}>
            <h1 className="mt-6 text-3xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight text-foreground">
              Des solutions numériques pour un avenir connecté
            </h1>
          </AnimationContainer>

          <AnimationContainer delay={0.3}>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              NUMEO est une entreprise de solutions numériques spécialisée dans
              la conception, le développement et l&apos;accompagnement
              d&apos;applications web et mobiles d&apos;envergure.
            </p>
          </AnimationContainer>
        </div>

        {/* Histoire & ADN */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-28">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Notre Histoire
            </span>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground">
              Donner corps aux idées digitales avec précision
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Fondée sur la conviction que la technologie doit être un levier
              d&apos;efficacité simple et puissant, NUMEO accompagne les
              entreprises et institutions dans la digitalisation de leurs
              activités.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              De la mise en place de plateformes de streaming média à la
              dématérialisation de processus judiciaires sensibles ou la
              création de systèmes de réservation interactifs, nous réunissons
              le design UI/UX, l&apos;ingénierie logicielle et
              l&apos;infogérance sous un même toit.
            </p>
            {/* Note TODO pour les détails historiques spécifiques */}
            {/* TODO: ajouter la date de création officielle, le lieu de fondation et les fondateurs si souhaité */}
          </div>

          <div className="p-8 sm:p-10 rounded-2xl border border-border/70 bg-gradient-to-br from-card/80 to-muted/40 backdrop-blur-sm space-y-6 shadow-xl">
            <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <Code2 className="h-6 w-6" />
            </div>
            <h3 className="font-heading text-xl font-bold text-foreground">
              Notre Mission
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Rendre les organisations plus agiles, plus performantes et plus
              proches de leurs utilisateurs grâce à des outils digitaux sur
              mesure, sécurisés et maintenables.
            </p>
            <div className="pt-4 border-t border-border/50">
              <h4 className="font-heading text-sm font-semibold text-foreground mb-1">
                Notre Vision
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Un monde connecté où chaque entreprise dispose
                d&apos;infrastructures numériques fiables, capables de soutenir
                durablement son développement.
              </p>
            </div>
          </div>
        </div>

        {/* Nos Valeurs */}
        <div className="mb-28">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Les Principes Qui Nous Guident
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-foreground mt-2">
              Nos Valeurs Fondatrices
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {values.map((val, idx) => {
              const IconComp = val.icon;
              return (
                <div
                  key={idx}
                  className="p-7 rounded-2xl border border-border/70 bg-card/60 flex items-start gap-5 hover:border-primary/50 transition-colors"
                >
                  <div className="h-11 w-11 rounded-xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center shrink-0">
                    <IconComp className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-foreground">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section Équipe (Placeholders clairement balisés faciles à remplir) */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Les Talents Derrière NUMEO
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-foreground mt-2">
              Une équipe d&apos;experts engagés
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Des profils complémentaires réunis autour de la passion du code,
              du design et du produit.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <MagicCard
                key={member.id}
                className="group p-6 rounded-2xl border border-border/70 hover:border-primary/40 transition-colors flex flex-col justify-between h-full bg-card/60"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-full py-7 px-4 rounded-xl bg-gradient-to-b from-primary/10 via-muted/40 to-transparent flex flex-col items-center justify-center mb-6 border border-border/50 relative overflow-hidden">
                    <div className="absolute -top-10 w-36 h-36 bg-brand-royal/10 rounded-full blur-2xl pointer-events-none" />
                    <TeamAvatar src={member.avatar} name={member.name} />
                  </div>

                  <h3 className="font-heading text-lg font-bold text-foreground tracking-tight">
                    {member.name}
                  </h3>
                  <span className="text-xs font-semibold text-primary block mt-1 leading-snug">
                    {member.role}
                  </span>
                  <p className="mt-3.5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {member.bio}
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-border/40 flex items-center justify-between text-[11px] uppercase tracking-wider font-medium text-muted-foreground/80">
                  <span>NUMEO</span>
                  <span>Équipe</span>
                </div>
              </MagicCard>
            ))}
          </div>
        </div>
      </MaxWidthWrapper>

      {/* CTA Final */}
      <CTASection />
    </div>
  );
}
