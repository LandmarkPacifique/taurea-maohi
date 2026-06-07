import Link from "next/link";
import {
  Container,
  Button,
  Badge,
  SectionHeading,
  FeatureCard,
  WaveDivider,
} from "@/components/ui";
import Icon from "@/components/Icon";
import { Emblem } from "@/components/Logo";
import { testimonials, posts, events, partners } from "@/lib/content";
import { formatDate } from "@/lib/format";

export default function HomePage() {
  return (
    <>
      {/* ============================= HERO ============================= */}
      <section className="tapa-bg relative overflow-hidden text-cream">
        <Container className="relative z-10 grid gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:items-center">
          <div>
            <Badge tone="gold">Mentorat des jeunes māʻohi</Badge>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-tight text-balance sm:text-5xl lg:text-6xl">
              Ensemble, transformons l&apos;avenir de notre jeunesse
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream-200">
              Taure&apos;a Maōhi Transformers accompagne les jeunes de Polynésie
              dans leur parcours d&apos;études, d&apos;orientation et
              d&apos;insertion, grâce à un mentorat humain et bienveillant.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/adhesion/mentore" variant="gold" size="lg" icon="arrowRight">
                Devenir mentoré
              </Button>
              <Button
                href="/adhesion/mentor"
                size="lg"
                className="bg-cream text-navy hover:bg-cream-200"
              >
                Devenir mentor
              </Button>
              <Button
                href="/adhesion"
                size="lg"
                variant="outline"
                className="border-cream text-cream hover:bg-cream hover:text-navy"
              >
                Adhérer
              </Button>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4">
              {[
                ["120+", "jeunes accompagnés"],
                ["60", "mentors bénévoles"],
                ["5 ans", "au service de la jeunesse"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="font-display text-3xl font-semibold text-gold">
                    {n}
                  </dt>
                  <dd className="mt-1 text-sm text-cream-200">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Emblème décoratif */}
          <div className="relative hidden justify-center lg:flex">
            <div className="relative flex h-80 w-80 items-center justify-center rounded-full bg-cream/5 ring-1 ring-cream/10">
              <div className="absolute inset-6 rounded-full bg-cream/5 ring-1 ring-cream/10" />
              <Emblem className="h-56 w-56 drop-shadow-xl" />
            </div>
          </div>
        </Container>
        <WaveDivider className="block h-10 w-full text-cream sm:h-14" />
      </section>

      {/* ====================== PRÉSENTATION ====================== */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Notre raison d'être"
            title="Un pont entre les générations"
            intro="Nous relions des jeunes motivés à des mentors expérimentés pour ouvrir des perspectives, renforcer la confiance et révéler les talents de demain."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <FeatureCard icon="graduation" title="Études">
              Réussir sa scolarité, choisir sa filière et préparer
              l&apos;enseignement supérieur, ici ou ailleurs.
            </FeatureCard>
            <FeatureCard icon="compass" title="Orientation">
              Découvrir les métiers, clarifier son projet et prendre des
              décisions éclairées à chaque étape.
            </FeatureCard>
            <FeatureCard icon="handshake" title="Insertion">
              Construire son réseau, décrocher stages et premiers emplois,
              s&apos;intégrer dans le monde professionnel.
            </FeatureCard>
          </div>
        </Container>
      </section>

      {/* ====================== MISE EN AVANT ====================== */}
      <section className="bg-cream-100 py-16 sm:py-20">
        <Container>
          <div className="grid gap-6 lg:grid-cols-3">
            <HighlightCard
              tone="gold"
              eyebrow="Pour les jeunes"
              title="Devenir mentoré"
              text="Bénéficiez d'un accompagnement gratuit et personnalisé. Création de compte après validation par l'équipe."
              href="/adhesion/mentore"
              cta="Créer mon compte jeune"
            />
            <HighlightCard
              tone="navy"
              eyebrow="Pour les bénévoles"
              title="Devenir mentor"
              text="Partagez votre expérience. Adhésion après validation et paiement de la cotisation en ligne sécurisé."
              href="/adhesion/mentor"
              cta="Devenir mentor"
            />
            <HighlightCard
              tone="ocean"
              eyebrow="Soutenir l'association"
              title="Adhérer"
              text="Rejoignez le mouvement et soutenez le mentorat des jeunes māʻohi, quelle que soit votre disponibilité."
              href="/adhesion"
              cta="Découvrir l'adhésion"
            />
          </div>
        </Container>
      </section>

      {/* ====================== TÉMOIGNAGES ====================== */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Ils témoignent"
            title="Des parcours qui inspirent"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure
                key={t.name}
                className="flex flex-col rounded-2xl border border-cream-300 bg-white/70 p-6"
              >
                <div className="mb-3 flex gap-0.5 text-gold">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Icon key={i} name="star" className="h-4 w-4 fill-gold" />
                  ))}
                </div>
                <blockquote className="flex-1 text-ink-soft">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5 border-t border-cream-300 pt-4">
                  <p className="font-semibold text-navy">{t.name}</p>
                  <p className="text-sm text-ink-soft">{t.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      {/* ================ ACTUALITÉS & ÉVÉNEMENTS ================ */}
      <section className="bg-cream-100 py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Actualités */}
            <div>
              <div className="flex items-end justify-between">
                <SectionHeading eyebrow="Le blog" title="Actualités récentes" />
                <Link
                  href="/blog"
                  className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-navy hover:text-gold-600 sm:inline-flex"
                >
                  Tout voir <Icon name="arrowRight" className="h-4 w-4" />
                </Link>
              </div>
              <div className="mt-8 space-y-4">
                {posts.slice(0, 3).map((p) => (
                  <Link
                    key={p.slug}
                    href={`/blog/${p.slug}`}
                    className="group flex gap-4 rounded-2xl border border-cream-300 bg-white/70 p-4 transition-colors hover:border-gold-200 hover:bg-white"
                  >
                    <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-navy text-cream">
                      <span className="font-display text-lg font-semibold leading-none">
                        {new Date(p.date).getDate()}
                      </span>
                      <span className="text-[0.65rem] uppercase">
                        {new Date(p.date).toLocaleDateString("fr-FR", {
                          month: "short",
                        })}
                      </span>
                    </div>
                    <div>
                      <Badge tone="gold">{p.category}</Badge>
                      <h3 className="mt-1 font-semibold text-navy group-hover:text-gold-600">
                        {p.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-sm text-ink-soft">
                        {p.excerpt}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Événements */}
            <div>
              <div className="flex items-end justify-between">
                <SectionHeading
                  eyebrow="Agenda"
                  title="Événements à venir"
                />
                <Link
                  href="/evenements"
                  className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-navy hover:text-gold-600 sm:inline-flex"
                >
                  Tout voir <Icon name="arrowRight" className="h-4 w-4" />
                </Link>
              </div>
              <div className="mt-8 space-y-4">
                {events.map((e) => (
                  <div
                    key={e.slug}
                    className="rounded-2xl border border-cream-300 bg-white/70 p-5"
                  >
                    <div className="flex items-center gap-2">
                      <Badge tone="ocean">{e.type}</Badge>
                      <span className="text-sm font-semibold text-navy">
                        {formatDate(e.date)}
                      </span>
                    </div>
                    <h3 className="mt-2 font-semibold text-navy">{e.title}</h3>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-soft">
                      <Icon name="mapPin" className="h-4 w-4" /> {e.location}
                    </p>
                    {e.registration && (
                      <Link
                        href={`/evenements/${e.slug}`}
                        className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-gold-600 hover:text-gold-700"
                      >
                        S&apos;inscrire <Icon name="arrowRight" className="h-4 w-4" />
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ====================== PARTENAIRES ====================== */}
      <section className="py-14">
        <Container>
          <p className="text-center text-sm font-semibold uppercase tracking-[0.18em] text-ink-soft">
            Ils nous soutiennent
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {partners.map((p) => (
              <span key={p} className="text-sm font-semibold text-navy/60">
                {p}
              </span>
            ))}
          </div>
        </Container>
      </section>

      {/* ====================== APPEL FINAL ====================== */}
      <section className="pb-20">
        <Container>
          <div className="tapa-bg overflow-hidden rounded-3xl px-8 py-14 text-center text-cream sm:px-12">
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold text-balance sm:text-4xl">
              Prêt·e à faire partie de l&apos;aventure ?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-cream-200">
              Que vous soyez jeune en quête de repères ou professionnel désireux
              de transmettre, votre place est ici.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button href="/adhesion/mentore" variant="gold" size="lg">
                Je suis un jeune
              </Button>
              <Button
                href="/adhesion/mentor"
                size="lg"
                className="bg-cream text-navy hover:bg-cream-200"
              >
                Je veux mentorer
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

function HighlightCard({
  tone,
  eyebrow,
  title,
  text,
  href,
  cta,
}: {
  tone: "gold" | "navy" | "ocean";
  eyebrow: string;
  title: string;
  text: string;
  href: string;
  cta: string;
}) {
  const tones = {
    gold: "from-gold-50 to-cream border-gold-200",
    navy: "from-navy-50 to-cream border-navy-100",
    ocean: "from-ocean-50 to-cream border-ocean-100",
  };
  return (
    <div
      className={`flex flex-col rounded-3xl border bg-gradient-to-b ${tones[tone]} p-7`}
    >
      <p className="text-xs font-bold uppercase tracking-wide text-gold-600">
        {eyebrow}
      </p>
      <h3 className="mt-2 font-display text-2xl font-semibold text-navy">
        {title}
      </h3>
      <p className="mt-3 flex-1 text-ink-soft">{text}</p>
      <Link
        href={href}
        className="mt-6 inline-flex items-center gap-1 font-semibold text-navy hover:text-gold-600"
      >
        {cta} <Icon name="arrowRight" className="h-4 w-4" />
      </Link>
    </div>
  );
}
