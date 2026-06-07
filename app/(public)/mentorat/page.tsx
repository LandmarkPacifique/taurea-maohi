import type { Metadata } from "next";
import {
  Container,
  PageHero,
  SectionHeading,
  FeatureCard,
  Button,
  Badge,
} from "@/components/ui";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "Le mentorat",
  description:
    "Comment fonctionne le mentorat : étapes, engagements, bénéfices pour les jeunes et les mentors, et processus d'appariement.",
};

const steps = [
  {
    title: "Candidature",
    text: "Le jeune crée son compte mentoré ; le mentor adhère et règle sa cotisation.",
  },
  {
    title: "Validation",
    text: "L'équipe étudie chaque demande et vérifie les engagements (charte, RGPD).",
  },
  {
    title: "Appariement",
    text: "Nous formons le binôme selon les objectifs, le profil et les disponibilités.",
  },
  {
    title: "Accompagnement",
    text: "Rencontres régulières, objectifs partagés et suivi sur toute l'année.",
  },
  {
    title: "Bilan",
    text: "Points d'étape et bilan final pour mesurer les progrès et célébrer les réussites.",
  },
];

export default function MentoratPage() {
  return (
    <>
      <PageHero
        eyebrow="Le mentorat"
        title="Un accompagnement humain, structuré et durable"
        intro="Le mentorat repose sur une relation de confiance entre un jeune et un adulte expérimenté, encadrée par l'association."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/adhesion/mentore" variant="gold">
            Devenir mentoré
          </Button>
          <Button
            href="/adhesion/mentor"
            className="bg-cream text-navy hover:bg-cream-200"
          >
            Devenir mentor
          </Button>
        </div>
      </PageHero>

      {/* Étapes */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Comment ça marche"
            title="Le parcours en 5 étapes"
          />
          <ol className="mt-12 grid gap-6 md:grid-cols-5">
            {steps.map((s, i) => (
              <li key={s.title} className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy font-display text-lg font-semibold text-gold">
                  {i + 1}
                </div>
                <h3 className="mt-4 font-semibold text-navy">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Engagements */}
      <section className="bg-cream-100 py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div className="rounded-3xl border border-cream-300 bg-white/70 p-8">
            <Badge tone="gold">Engagements du mentoré</Badge>
            <ul className="mt-5 space-y-3">
              {[
                "Participer activement et régulièrement aux rencontres",
                "Se fixer des objectifs et faire preuve de motivation",
                "Respecter la charte d'engagement et le règlement intérieur",
                "Communiquer avec son mentor et l'équipe",
              ].map((t) => (
                <li key={t} className="flex gap-3 text-ink-soft">
                  <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-cream-300 bg-white/70 p-8">
            <Badge tone="navy">Engagements du mentor</Badge>
            <ul className="mt-5 space-y-3">
              {[
                "Offrir une présence régulière et bienveillante",
                "Respecter la charte éthique et la protection des jeunes",
                "Suivre les bonnes pratiques et participer à l'intervision",
                "Préserver la confidentialité des échanges",
              ].map((t) => (
                <li key={t} className="flex gap-3 text-ink-soft">
                  <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Bénéfices */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Pourquoi participer"
            title="Des bénéfices partagés"
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <div>
              <h3 className="font-display text-xl font-semibold text-navy">
                Pour les jeunes
              </h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <FeatureCard icon="target" title="Un cap clair">
                  Définir un projet et avancer pas à pas avec un repère de
                  confiance.
                </FeatureCard>
                <FeatureCard icon="sparkles" title="La confiance en soi">
                  Oser, se tromper et progresser dans un cadre sécurisant.
                </FeatureCard>
                <FeatureCard icon="globe" title="Un réseau">
                  Accéder à des opportunités, contacts et stages.
                </FeatureCard>
                <FeatureCard icon="book" title="Des ressources">
                  CV, fiches métiers, supports et vidéos dédiés.
                </FeatureCard>
              </div>
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold text-navy">
                Pour les mentors
              </h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <FeatureCard icon="heart" title="Transmettre">
                  Donner du sens à son expérience en aidant un jeune à grandir.
                </FeatureCard>
                <FeatureCard icon="users" title="Une communauté">
                  Rejoindre un collectif de mentors et partager ses pratiques.
                </FeatureCard>
                <FeatureCard icon="chart" title="Se développer">
                  Renforcer ses compétences d&apos;écoute et
                  d&apos;accompagnement.
                </FeatureCard>
                <FeatureCard icon="star" title="De la fierté">
                  Vivre des réussites concrètes et des rencontres marquantes.
                </FeatureCard>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Appariement */}
      <section className="bg-cream-100 py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Processus d'appariement"
              title="Le bon mentor pour le bon jeune"
              intro="L'appariement est au cœur de la réussite. Nous prenons le temps de bien comprendre chacun avant de former un binôme."
            />
          </div>
          <ol className="space-y-4">
            {[
              "Analyse des objectifs, du parcours et des centres d'intérêt du jeune",
              "Identification des compétences et disponibilités du mentor",
              "Proposition de binôme et rencontre de découverte",
              "Validation mutuelle puis lancement de l'accompagnement",
            ].map((t, i) => (
              <li
                key={t}
                className="flex gap-4 rounded-2xl border border-cream-300 bg-white/70 p-4"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold font-semibold text-navy-800">
                  {i + 1}
                </span>
                <span className="text-ink-soft">{t}</span>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
