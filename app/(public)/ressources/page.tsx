import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero, Badge, SectionHeading } from "@/components/ui";
import Icon, { type IconName } from "@/components/Icon";
import { resources } from "@/lib/content";

export const metadata: Metadata = {
  title: "Ressources",
  description:
    "Ressources publiques pour l'orientation et l'insertion : modèles de CV, fiches métiers et guides. Accès étendu en espace privé.",
};

const typeIcon: Record<string, IconName> = {
  Modèle: "fileText",
  Fiche: "book",
  Vidéo: "sparkles",
  Guide: "compass",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Ressources"
        title="S'outiller pour réussir"
        intro="Un aperçu public de nos ressources. Les supports complets sont accessibles dans les espaces mentoré et mentor après connexion."
      />

      <section className="py-14 sm:py-16">
        <Container>
          <SectionHeading
            eyebrow="Accès libre"
            title="Ressources publiques"
            intro="Téléchargeables sans compte. Les ressources marquées « privé » nécessitent une connexion."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {resources.map((r) => {
              const locked = r.access !== "public";
              return (
                <div
                  key={r.title}
                  className="flex gap-4 rounded-2xl border border-cream-300 bg-white/70 p-6"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-gold">
                    <Icon name={typeIcon[r.type] ?? "fileText"} className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone="ocean">{r.type}</Badge>
                      {locked && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-gold-700">
                          <Icon name="lock" className="h-3.5 w-3.5" />
                          {r.access === "mentore" ? "Espace mentoré" : "Espace mentor"}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 font-semibold text-navy">{r.title}</h3>
                    <p className="mt-1 text-sm text-ink-soft">{r.description}</p>
                    {locked ? (
                      <Link
                        href="/connexion"
                        className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-gold-600"
                      >
                        Se connecter pour accéder
                        <Icon name="arrowRight" className="h-4 w-4" />
                      </Link>
                    ) : (
                      <button className="mt-3 inline-flex cursor-pointer items-center gap-1 text-sm font-semibold text-ocean-700 hover:text-ocean-600">
                        Télécharger
                        <Icon name="download" className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 grid gap-4 rounded-3xl border border-cream-300 bg-cream-100 p-7 sm:grid-cols-2 sm:items-center">
            <div>
              <h3 className="font-display text-xl font-semibold text-navy">
                Besoin de plus de ressources ?
              </h3>
              <p className="mt-1 text-ink-soft">
                Les jeunes mentorés et les mentors accèdent à une bibliothèque
                complète : vidéos, webinaires, guides et modèles.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 sm:justify-end">
              <Link
                href="/adhesion/mentore"
                className="rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-navy-800 hover:bg-gold-300"
              >
                Devenir mentoré
              </Link>
              <Link
                href="/adhesion/mentor"
                className="rounded-full border-2 border-navy px-5 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-cream"
              >
                Devenir mentor
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
