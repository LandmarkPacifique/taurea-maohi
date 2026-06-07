import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero, Badge } from "@/components/ui";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "Adhésion",
  description:
    "Adhérer à Taure'a Maōhi Transformers : devenir mentoré (gratuit, sur validation) ou mentor (adhésion + cotisation en ligne).",
};

export default function AdhesionPage() {
  return (
    <>
      <PageHero
        eyebrow="Adhésion"
        title="Rejoindre Taure'a Maōhi Transformers"
        intro="Deux parcours d'adhésion selon votre profil. Choisissez celui qui vous correspond."
      />

      <section className="py-14 sm:py-16">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Mentoré */}
            <div className="flex flex-col rounded-3xl border-2 border-gold-200 bg-gold-50/50 p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold text-navy-800">
                  <Icon name="graduation" className="h-6 w-6" />
                </div>
                <div>
                  <Badge tone="gold">Jeune</Badge>
                  <h2 className="font-display text-2xl font-semibold text-navy">
                    Devenir mentoré
                  </h2>
                </div>
              </div>
              <p className="mt-4 text-3xl font-bold text-navy">
                Gratuit
                <span className="ml-2 text-base font-normal text-ink-soft">
                  pour les jeunes
                </span>
              </p>
              <ul className="mt-5 flex-1 space-y-3 text-sm">
                {[
                  "Formulaire de création de compte jeune",
                  "Accès aux ressources internes dédiées (CV, fiches métiers, vidéos)",
                  "Mise en relation avec un mentor",
                  "Activation après validation par l'équipe",
                  "Autorisation parentale requise pour les mineurs",
                ].map((t) => (
                  <li key={t} className="flex gap-2 text-ink-soft">
                    <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                    {t}
                  </li>
                ))}
              </ul>
              <Link
                href="/adhesion/mentore"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-navy-800 transition-colors hover:bg-gold-300"
              >
                Créer mon compte jeune
                <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
            </div>

            {/* Mentor */}
            <div className="flex flex-col rounded-3xl border-2 border-navy-100 bg-navy-50/40 p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold">
                  <Icon name="handshake" className="h-6 w-6" />
                </div>
                <div>
                  <Badge tone="navy">Bénévole</Badge>
                  <h2 className="font-display text-2xl font-semibold text-navy">
                    Devenir mentor
                  </h2>
                </div>
              </div>
              <p className="mt-4 text-3xl font-bold text-navy">
                Cotisation
                <span className="ml-2 text-base font-normal text-ink-soft">
                  annuelle
                </span>
              </p>
              <ul className="mt-5 flex-1 space-y-3 text-sm">
                {[
                  "Formulaire d'adhésion mentor",
                  "Paiement sécurisé de la cotisation en ligne",
                  "Accès à l'espace mentor et aux outils d'accompagnement",
                  "Ressources, guides et webinaires",
                  "Activation après validation + paiement",
                ].map((t) => (
                  <li key={t} className="flex gap-2 text-ink-soft">
                    <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-navy-600" />
                    {t}
                  </li>
                ))}
              </ul>
              <Link
                href="/adhesion/mentor"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 font-semibold text-cream transition-colors hover:bg-navy-700"
              >
                Adhérer comme mentor
                <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Chartes à accepter */}
          <div className="mt-10 rounded-3xl border border-cream-300 bg-cream-100 p-7">
            <div className="flex items-start gap-3">
              <Icon name="shield" className="mt-0.5 h-6 w-6 shrink-0 text-navy" />
              <div>
                <h3 className="font-display text-lg font-semibold text-navy">
                  À lire et accepter avant l&apos;adhésion
                </h3>
                <p className="mt-1 text-sm text-ink-soft">
                  L&apos;adhésion implique l&apos;acceptation en ligne de nos
                  chartes et de notre politique de confidentialité.
                </p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {[
                    ["Charte du mentorat", "/chartes/mentorat"],
                    ["Charte d'utilisation du site", "/chartes/utilisation"],
                    ["Règlement intérieur", "/chartes/reglement-interieur"],
                    ["Charte d'engagement", "/chartes/engagement"],
                    ["Charte éthique & protection des jeunes", "/chartes/ethique"],
                    ["Politique de confidentialité & RGPD", "/confidentialite"],
                  ].map(([label, href]) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-ocean-700 hover:text-ocean-600"
                      >
                        <Icon name="fileText" className="h-4 w-4" />
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
