import Link from "next/link";
import { Container, PageHero } from "./ui";
import Icon from "./Icon";
import { legalNav } from "@/lib/site";
import { formatDate } from "@/lib/format";
import type { LegalDoc } from "@/lib/legal";

/** Gabarit commun pour les chartes et pages légales. */
export default function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <PageHero eyebrow="Document officiel" title={doc.title} intro={doc.intro} />
      <section className="py-12 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-[1fr_260px] lg:items-start">
          <article>
            <p className="text-sm text-ink-soft">
              Dernière mise à jour : {formatDate(doc.updated)}
            </p>
            <div className="mt-6 space-y-8">
              {doc.sections.map((s, i) => (
                <section key={i}>
                  {s.heading && (
                    <h2 className="font-display text-xl font-semibold text-navy">
                      {s.heading}
                    </h2>
                  )}
                  {s.paragraphs?.map((p, j) => (
                    <p key={j} className="mt-3 leading-relaxed text-ink-soft">
                      {p}
                    </p>
                  ))}
                  {s.list && (
                    <ul className="mt-3 space-y-2">
                      {s.list.map((item, j) => (
                        <li key={j} className="flex gap-3 text-ink-soft">
                          <Icon
                            name="check"
                            className="mt-0.5 h-5 w-5 shrink-0 text-gold-600"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            <div className="mt-10 rounded-2xl bg-cream-100 p-5 text-sm text-ink-soft">
              Ce document est un texte-cadre fourni à titre indicatif. Faites-le
              valider juridiquement avant publication officielle.
            </div>
          </article>

          {/* Sommaire des documents */}
          <aside className="lg:sticky lg:top-24">
            <h2 className="text-sm font-bold uppercase tracking-wide text-ink-soft">
              Autres documents
            </h2>
            <ul className="mt-4 space-y-1">
              {legalNav.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-navy hover:bg-cream-100"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </Container>
      </section>
    </>
  );
}
