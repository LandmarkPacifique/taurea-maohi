import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero, SectionHeading } from "@/components/ui";
import Icon from "@/components/Icon";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support & aide",
  description:
    "Centre d'aide : questions fréquentes sur l'adhésion, la connexion, les paiements et les espaces privés.",
};

const faqs: { q: string; a: string }[] = [
  {
    q: "Comment devenir mentoré ?",
    a: "Remplissez le formulaire de création de compte jeune. Après validation par l'équipe, vous recevez un e-mail d'activation pour accéder à votre espace mentoré.",
  },
  {
    q: "Comment devenir mentor ?",
    a: "Complétez le formulaire mentor puis réglez votre cotisation en ligne de façon sécurisée. Votre accès est activé après validation et confirmation du paiement.",
  },
  {
    q: "L'adhésion des jeunes est-elle payante ?",
    a: "Non. L'accès à l'espace mentoré et aux ressources dédiées est gratuit pour les jeunes. Seuls les mentors s'acquittent d'une cotisation.",
  },
  {
    q: "J'ai oublié mon mot de passe, que faire ?",
    a: "Cliquez sur « Mot de passe oublié » depuis la page de connexion. Un lien de réinitialisation vous sera envoyé par e-mail.",
  },
  {
    q: "Je suis mineur : que dois-je fournir ?",
    a: "Les mineurs doivent fournir une autorisation parentale et un consentement RGPD signés par le représentant légal, disponibles dans nos documents téléchargeables.",
  },
  {
    q: "Comment contacter mon mentor / mon mentoré ?",
    a: "Une messagerie intégrée est disponible dans votre espace privé, une fois le binôme constitué et validé par l'équipe.",
  },
];

export default function HelpPage() {
  return (
    <>
      <PageHero
        eyebrow="Support & aide"
        title="Comment pouvons-nous vous aider ?"
        intro="Retrouvez les réponses aux questions les plus fréquentes. Si vous ne trouvez pas, l'équipe reste joignable."
      />

      <section className="py-12 sm:py-16">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Questions fréquentes" />
          <div className="mt-8 space-y-3">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-cream-300 bg-white/70 p-5 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold text-navy">
                  {f.q}
                  <Icon
                    name="chevronDown"
                    className="h-5 w-5 shrink-0 text-gold-600 transition-transform group-open:rotate-180"
                  />
                </summary>
                <p className="mt-3 text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-cream-300 bg-cream-100 p-7 text-center">
            <h2 className="font-display text-xl font-semibold text-navy">
              Vous n&apos;avez pas trouvé votre réponse ?
            </h2>
            <p className="mt-2 text-ink-soft">
              Notre équipe est là pour vous accompagner.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link
                href="/contact"
                className="rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-cream hover:bg-navy-700"
              >
                Nous contacter
              </Link>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 rounded-full border-2 border-navy px-5 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-cream"
              >
                <Icon name="mail" className="h-4 w-4" /> {site.email}
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
