import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero, Badge } from "@/components/ui";
import Icon from "@/components/Icon";
import { posts } from "@/lib/content";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Actualités & blog",
  description:
    "Toutes les actualités de l'association, conseils d'orientation, portraits de mentors et retours d'événements.",
};

const categories = ["Tous", "Association", "Orientation", "Portraits", "Événements"];

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <>
      <PageHero
        eyebrow="Le blog"
        title="Actualités & ressources publiques"
        intro="Conseils, portraits et nouvelles de l'association pour suivre la vie du mentorat māʻohi."
      />

      <section className="py-14 sm:py-16">
        <Container>
          {/* Filtres (statique — à brancher) */}
          <div className="flex flex-wrap gap-2">
            {categories.map((c, i) => (
              <button
                key={c}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                  i === 0
                    ? "bg-navy text-cream"
                    : "border border-cream-300 bg-white text-navy hover:bg-cream-100"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* À la une */}
          <Link
            href={`/blog/${featured.slug}`}
            className="group mt-8 grid overflow-hidden rounded-3xl border border-cream-300 bg-white/70 transition-colors hover:border-gold-200 md:grid-cols-2"
          >
            <div className="tapa-bg flex min-h-48 items-center justify-center p-8">
              <Icon name="fileText" className="h-16 w-16 text-gold/70" />
            </div>
            <div className="p-7">
              <div className="flex items-center gap-2">
                <Badge tone="gold">À la une</Badge>
                <Badge tone="navy">{featured.category}</Badge>
              </div>
              <h2 className="mt-3 font-display text-2xl font-semibold text-navy group-hover:text-gold-600">
                {featured.title}
              </h2>
              <p className="mt-3 text-ink-soft">{featured.excerpt}</p>
              <p className="mt-4 flex items-center gap-3 text-sm text-ink-soft">
                <span>{formatDate(featured.date)}</span>
                <span aria-hidden>·</span>
                <span className="flex items-center gap-1">
                  <Icon name="clock" className="h-4 w-4" /> {featured.readingTime} min
                </span>
              </p>
            </div>
          </Link>

          {/* Grille */}
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-cream-300 bg-white/70 transition-colors hover:border-gold-200 hover:bg-white"
              >
                <div className="flex h-32 items-center justify-center bg-cream-200">
                  <Icon name="fileText" className="h-10 w-10 text-navy/30" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <Badge tone="navy">{p.category}</Badge>
                  <h3 className="mt-2 font-display text-lg font-semibold text-navy group-hover:text-gold-600">
                    {p.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-ink-soft">{p.excerpt}</p>
                  <p className="mt-4 flex items-center gap-2 text-xs text-ink-soft">
                    <span>{formatDate(p.date)}</span>
                    <span aria-hidden>·</span>
                    <span>{p.readingTime} min de lecture</span>
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
