import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Badge, Button } from "@/components/ui";
import Icon from "@/components/Icon";
import Prose from "@/components/Prose";
import { posts } from "@/lib/content";
import { formatDate } from "@/lib/format";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return {
    title: post?.title ?? "Article",
    description: post?.excerpt,
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="py-12 sm:py-16">
      <Container className="max-w-3xl">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-gold-600"
        >
          <Icon name="arrowRight" className="h-4 w-4 rotate-180" /> Retour au blog
        </Link>

        <div className="mt-6 flex items-center gap-3">
          <Badge tone="gold">{post.category}</Badge>
          <span className="text-sm text-ink-soft">{formatDate(post.date)}</span>
          <span className="flex items-center gap-1 text-sm text-ink-soft">
            <Icon name="clock" className="h-4 w-4" /> {post.readingTime} min
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-semibold text-navy text-balance sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-4 text-lg text-ink-soft">{post.excerpt}</p>

        <div className="my-8 h-px bg-cream-300" />

        <Prose>
          <p>
            Cet article est un contenu de démonstration. Dans la version finale,
            le texte proviendra de l&apos;espace d&apos;administration (édition de
            contenu) et pourra inclure images, citations et liens vers les
            ressources.
          </p>
          <h2>Un accompagnement qui change la donne</h2>
          <p>
            Le mentorat permet aux jeunes de bénéficier d&apos;un regard
            extérieur bienveillant. Chaque binôme avance à son rythme, autour
            d&apos;objectifs concrets et atteignables.
          </p>
          <ul>
            <li>Des rencontres régulières et structurées</li>
            <li>Des ressources adaptées au projet du jeune</li>
            <li>Un suivi par l&apos;équipe de l&apos;association</li>
          </ul>
          <h2>Et la suite ?</h2>
          <p>
            Rejoignez-nous pour faire vivre cette dynamique, comme mentoré, comme
            mentor, ou en soutenant l&apos;association.
          </p>
        </Prose>

        <div className="mt-10 flex flex-wrap gap-3 rounded-2xl bg-cream-100 p-6">
          <Button href="/adhesion/mentore" variant="gold">
            Devenir mentoré
          </Button>
          <Button href="/adhesion/mentor" variant="outline">
            Devenir mentor
          </Button>
        </div>
      </Container>
    </article>
  );
}
