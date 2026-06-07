import type { Metadata } from "next";
import { Container, PageHero, SectionHeading } from "@/components/ui";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "Documents téléchargeables",
  description:
    "Téléchargez les chartes, le règlement intérieur, l'autorisation parentale et les formulaires de l'association.",
};

const documents = [
  {
    title: "Charte du mentorat",
    desc: "L'esprit et le cadre du mentorat.",
    format: "PDF",
  },
  {
    title: "Charte d'engagement des mentorés et mentors",
    desc: "Les engagements réciproques.",
    format: "PDF",
  },
  {
    title: "Charte éthique & protection des jeunes",
    desc: "Règles de protection des mineurs.",
    format: "PDF",
  },
  {
    title: "Règlement intérieur",
    desc: "Fonctionnement de l'association.",
    format: "PDF",
  },
  {
    title: "Autorisation parentale (mineurs)",
    desc: "À remplir et signer par le représentant légal.",
    format: "PDF",
  },
  {
    title: "Consentement RGPD parental",
    desc: "Consentement au traitement des données du mineur.",
    format: "PDF",
  },
  {
    title: "Politique de confidentialité & RGPD",
    desc: "Protection de vos données personnelles.",
    format: "PDF",
  },
  {
    title: "Fiche d'adhésion mentor",
    desc: "Formulaire papier d'adhésion.",
    format: "PDF",
  },
];

export default function DocumentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Ressources officielles"
        title="Documents téléchargeables"
        intro="Retrouvez l'ensemble des chartes, formulaires et autorisations de l'association."
      />

      <section className="py-12 sm:py-16">
        <Container>
          <SectionHeading eyebrow="Bibliothèque" title="Tous les documents" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {documents.map((d) => (
              <div
                key={d.title}
                className="flex items-center gap-4 rounded-2xl border border-cream-300 bg-white/70 p-5 transition-colors hover:border-gold-200"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-gold">
                  <Icon name="fileText" className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h2 className="font-semibold text-navy">{d.title}</h2>
                  <p className="text-sm text-ink-soft">{d.desc}</p>
                </div>
                <button
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-navy px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-cream"
                  aria-label={`Télécharger ${d.title} (${d.format})`}
                >
                  <Icon name="download" className="h-4 w-4" />
                  {d.format}
                </button>
              </div>
            ))}
          </div>

          <p className="mt-8 rounded-2xl bg-cream-100 p-5 text-sm text-ink-soft">
            Déposez vos fichiers PDF dans le dossier <code className="rounded bg-cream-200 px-1.5 py-0.5">public/documents/</code> et reliez chaque bouton au fichier correspondant.
          </p>
        </Container>
      </section>
    </>
  );
}
