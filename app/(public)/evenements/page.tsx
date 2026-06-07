import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero, Badge, Button } from "@/components/ui";
import Icon from "@/components/Icon";
import { events } from "@/lib/content";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Événements",
  description:
    "Calendrier des événements de l'association : ateliers, rencontres et forums. Inscriptions ouvertes.",
};

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Agenda"
        title="Nos prochains événements"
        intro="Ateliers, rencontres et forums tout au long de l'année. Inscrivez-vous aux événements ouverts."
      />

      <section className="py-14 sm:py-16">
        <Container>
          <div className="space-y-5">
            {events.map((e) => (
              <div
                key={e.slug}
                className="grid gap-6 rounded-3xl border border-cream-300 bg-white/70 p-6 sm:grid-cols-[auto_1fr_auto] sm:items-center"
              >
                {/* Date */}
                <div className="flex h-20 w-20 flex-col items-center justify-center rounded-2xl bg-navy text-cream">
                  <span className="font-display text-2xl font-semibold leading-none">
                    {new Date(e.date).getDate()}
                  </span>
                  <span className="text-xs uppercase tracking-wide">
                    {new Date(e.date).toLocaleDateString("fr-FR", { month: "short" })}
                  </span>
                  <span className="text-xs text-cream-200">
                    {new Date(e.date).getFullYear()}
                  </span>
                </div>

                {/* Infos */}
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone="ocean">{e.type}</Badge>
                    {e.registration ? (
                      <Badge tone="gold">Inscriptions ouvertes</Badge>
                    ) : (
                      <Badge tone="cream">Bientôt</Badge>
                    )}
                  </div>
                  <h2 className="mt-2 font-display text-xl font-semibold text-navy">
                    {e.title}
                  </h2>
                  <p className="mt-1 text-ink-soft">{e.description}</p>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-soft">
                    <span className="flex items-center gap-1.5">
                      <Icon name="calendar" className="h-4 w-4" /> {formatDate(e.date)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Icon name="clock" className="h-4 w-4" /> {e.time}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Icon name="mapPin" className="h-4 w-4" /> {e.location}
                    </span>
                  </div>
                </div>

                {/* Action */}
                <div className="sm:text-right">
                  <Button
                    href={`/evenements/${e.slug}`}
                    variant={e.registration ? "gold" : "outline"}
                  >
                    {e.registration ? "S'inscrire" : "En savoir plus"}
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl bg-cream-100 p-6 text-center">
            <p className="text-ink-soft">
              Vous souhaitez organiser ou proposer un événement ?{" "}
              <Link href="/contact" className="font-semibold text-ocean-700 underline">
                Contactez l&apos;équipe
              </Link>
              .
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
