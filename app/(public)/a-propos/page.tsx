import type { Metadata } from "next";
import { Container, PageHero, SectionHeading, FeatureCard, Badge } from "@/components/ui";
import { team, partners } from "@/lib/content";

export const metadata: Metadata = {
  title: "L'association",
  description:
    "Histoire, valeurs et missions de Taure'a Maōhi Transformers, et présentation de l'équipe et des partenaires.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="L'association"
        title="Une jeunesse māʻohi qui se transforme"
        intro="Taure'a Maōhi Transformers est née de la conviction qu'aucun jeune ne devrait avancer seul. Notre mentorat tisse des liens durables entre les générations."
      />

      {/* Histoire */}
      <section className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHeading eyebrow="Notre histoire" title="D'une intuition à un mouvement" />
            <div className="mt-6 space-y-4 leading-relaxed text-ink-soft">
              <p>
                Fondée par des professionnels et des éducateurs polynésiens,
                l&apos;association est partie d&apos;un constat simple : la
                réussite des jeunes dépend autant de leur entourage que de leurs
                talents.
              </p>
              <p>
                En quelques années, nous avons accompagné plus d&apos;une
                centaine de jeunes vers l&apos;enseignement supérieur,
                l&apos;apprentissage et l&apos;emploi, portés par un réseau de
                mentors bénévoles engagés.
              </p>
              <p>
                Le nom <strong>Taure&apos;a Maōhi Transformers</strong> exprime
                notre ambition : faire grandir, transmettre et transformer, dans
                le respect de la culture et de l&apos;identité māʻohi.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-cream-300 bg-cream-100 p-8">
            <h3 className="font-display text-xl font-semibold text-navy">
              Nos valeurs
            </h3>
            <ul className="mt-5 space-y-4">
              {[
                ["Bienveillance", "Un cadre sûr, à l'écoute et sans jugement."],
                ["Engagement", "Une présence régulière et fiable dans la durée."],
                ["Culture māʻohi", "L'ancrage dans nos racines et notre langue."],
                ["Égalité des chances", "Ouvrir les portes à toutes et tous."],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-gold" />
                  <span>
                    <strong className="text-navy">{t}.</strong>{" "}
                    <span className="text-ink-soft">{d}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Missions */}
      <section className="bg-cream-100 py-16 sm:py-20">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Nos missions"
            title="Ce que nous faisons au quotidien"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <FeatureCard icon="users" title="Mettre en relation">
              Appairer chaque jeune avec un mentor selon ses aspirations et son
              profil.
            </FeatureCard>
            <FeatureCard icon="book" title="Outiller">
              Proposer ressources, ateliers et formations pour les jeunes comme
              pour les mentors.
            </FeatureCard>
            <FeatureCard icon="globe" title="Ouvrir des portes">
              Connecter les jeunes à un réseau de partenaires, d&apos;écoles et
              d&apos;entreprises.
            </FeatureCard>
          </div>
        </Container>
      </section>

      {/* Équipe */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="L'équipe"
            title="Des bénévoles au service des jeunes"
            intro="Un bureau et des bénévoles engagés font vivre l'association tout au long de l'année."
          />
          <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
            {team.map((m) => (
              <div key={m.name} className="text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-navy font-display text-xl font-semibold text-gold">
                  {m.initials}
                </div>
                <p className="mt-3 font-semibold text-navy">{m.name}</p>
                <p className="text-sm text-ink-soft">{m.role}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Partenaires */}
      <section className="bg-cream-100 py-16">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Réseaux & partenaires"
            title="Nous avançons ensemble"
          />
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {partners.map((p) => (
              <Badge key={p} tone="navy">
                {p}
              </Badge>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
