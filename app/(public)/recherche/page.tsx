import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero, Badge } from "@/components/ui";
import Icon from "@/components/Icon";
import { posts, events } from "@/lib/content";
import { mainNav, adhesionNav, legalNav } from "@/lib/site";

export const metadata: Metadata = {
  title: "Recherche",
  description: "Rechercher dans l'ensemble du site Taure'a Maōhi Transformers.",
};

type Result = { title: string; href: string; type: string; text: string };

/** Index de recherche simple (pages, articles, événements). */
function buildIndex(): Result[] {
  return [
    ...mainNav.map((l) => ({
      title: l.label,
      href: l.href,
      type: "Page",
      text: l.label,
    })),
    ...adhesionNav.map((l) => ({
      title: l.label,
      href: l.href,
      type: "Adhésion",
      text: l.description ?? l.label,
    })),
    ...legalNav.map((l) => ({
      title: l.label,
      href: l.href,
      type: "Document",
      text: l.label,
    })),
    ...posts.map((p) => ({
      title: p.title,
      href: `/blog/${p.slug}`,
      type: "Article",
      text: p.excerpt,
    })),
    ...events.map((e) => ({
      title: e.title,
      href: `/evenements/${e.slug}`,
      type: "Événement",
      text: e.description,
    })),
  ];
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const query = q.trim().toLowerCase();
  const results = query
    ? buildIndex().filter(
        (r) =>
          r.title.toLowerCase().includes(query) ||
          r.text.toLowerCase().includes(query),
      )
    : [];

  return (
    <>
      <PageHero
        eyebrow="Recherche"
        title={query ? `Résultats pour « ${q} »` : "Rechercher sur le site"}
      />
      <section className="py-12 sm:py-16">
        <Container className="max-w-3xl">
          <form action="/recherche">
            <div className="flex items-center gap-2 rounded-full border border-cream-300 bg-white px-5 py-3 focus-within:border-gold">
              <Icon name="search" className="h-5 w-5 text-ink-soft" />
              <input
                name="q"
                defaultValue={q}
                placeholder="Mentorat, adhésion, événement…"
                aria-label="Rechercher"
                className="w-full bg-transparent outline-none"
              />
              <button
                type="submit"
                className="cursor-pointer rounded-full bg-navy px-4 py-1.5 text-sm font-semibold text-cream hover:bg-navy-700"
              >
                Rechercher
              </button>
            </div>
          </form>

          <div className="mt-8 space-y-3">
            {query && results.length === 0 && (
              <p className="rounded-2xl bg-cream-100 p-6 text-center text-ink-soft">
                Aucun résultat. Essayez d&apos;autres mots-clés.
              </p>
            )}
            {results.map((r) => (
              <Link
                key={r.href + r.title}
                href={r.href}
                className="flex items-center gap-4 rounded-2xl border border-cream-300 bg-white/70 p-4 transition-colors hover:border-gold-200 hover:bg-white"
              >
                <div className="flex-1">
                  <Badge tone="navy">{r.type}</Badge>
                  <h2 className="mt-1 font-semibold text-navy">{r.title}</h2>
                  <p className="text-sm text-ink-soft">{r.text}</p>
                </div>
                <Icon name="arrowRight" className="h-5 w-5 shrink-0 text-gold-600" />
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
