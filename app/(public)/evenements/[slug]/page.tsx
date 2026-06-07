import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Badge } from "@/components/ui";
import Icon from "@/components/Icon";
import { Field, CheckboxField } from "@/components/Forms";
import { events } from "@/lib/content";
import { formatDate } from "@/lib/format";

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ev = events.find((e) => e.slug === slug);
  return { title: ev?.title ?? "Événement", description: ev?.description };
}

export default async function EventPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ev = events.find((e) => e.slug === slug);
  if (!ev) notFound();

  return (
    <div className="py-12 sm:py-16">
      <Container className="grid gap-10 lg:grid-cols-[1fr_380px] lg:items-start">
        <div>
          <Link
            href="/evenements"
            className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-gold-600"
          >
            <Icon name="arrowRight" className="h-4 w-4 rotate-180" /> Tous les événements
          </Link>
          <div className="mt-5 flex items-center gap-2">
            <Badge tone="ocean">{ev.type}</Badge>
            {ev.registration && <Badge tone="gold">Inscriptions ouvertes</Badge>}
          </div>
          <h1 className="mt-3 font-display text-3xl font-semibold text-navy sm:text-4xl">
            {ev.title}
          </h1>
          <p className="mt-4 text-lg text-ink-soft">{ev.description}</p>

          <dl className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              ["calendar", "Date", formatDate(ev.date)],
              ["clock", "Horaire", ev.time],
              ["mapPin", "Lieu", ev.location],
            ].map(([icon, label, value]) => (
              <div
                key={label}
                className="rounded-2xl border border-cream-300 bg-white/70 p-4"
              >
                <dt className="flex items-center gap-2 text-sm font-semibold text-navy">
                  <Icon name={icon as "calendar"} className="h-4 w-4 text-gold-600" />
                  {label}
                </dt>
                <dd className="mt-1 text-ink-soft">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 space-y-4 leading-relaxed text-ink-soft">
            <p>
              Cet événement s&apos;adresse aux jeunes mentorés, à leurs mentors
              et à toute personne intéressée par la démarche de
              l&apos;association. Le programme détaillé sera communiqué aux
              inscrits par e-mail.
            </p>
          </div>
        </div>

        {/* Carte d'inscription */}
        <aside className="rounded-3xl border border-cream-300 bg-cream-100 p-6 lg:sticky lg:top-24">
          {ev.registration ? (
            <>
              <h2 className="font-display text-xl font-semibold text-navy">
                S&apos;inscrire
              </h2>
              <p className="mt-1 text-sm text-ink-soft">
                Inscription gratuite, dans la limite des places disponibles.
              </p>
              <form className="mt-5 space-y-4">
                <Field label="Nom complet" name="nom" required />
                <Field label="E-mail" name="email" type="email" required />
                <Field label="Téléphone" name="tel" type="tel" />
                <CheckboxField name="rgpd-event" required>
                  J&apos;accepte que mes données soient utilisées pour gérer mon
                  inscription.
                </CheckboxField>
                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-full bg-gold px-5 py-3 font-semibold text-navy-800 transition-colors hover:bg-gold-300"
                >
                  Confirmer mon inscription
                </button>
              </form>
            </>
          ) : (
            <>
              <h2 className="font-display text-xl font-semibold text-navy">
                Inscriptions bientôt
              </h2>
              <p className="mt-2 text-sm text-ink-soft">
                Les inscriptions ne sont pas encore ouvertes. Abonnez-vous à la
                newsletter pour être prévenu·e.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex items-center gap-1 font-semibold text-ocean-700 underline"
              >
                Être tenu·e informé·e
              </Link>
            </>
          )}
        </aside>
      </Container>
    </div>
  );
}
