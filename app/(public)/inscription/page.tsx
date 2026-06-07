import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui";
import Icon from "@/components/Icon";
import { Emblem } from "@/components/Logo";

export const metadata: Metadata = {
  title: "Inscription",
  description: "Choisissez votre profil pour créer un compte : mentoré ou mentor.",
};

export default function RegisterPage() {
  return (
    <div className="py-12 sm:py-16">
      <Container className="max-w-2xl">
        <div className="flex flex-col items-center text-center">
          <Emblem className="h-14 w-14" />
          <h1 className="mt-4 font-display text-3xl font-semibold text-navy">
            Créer un compte
          </h1>
          <p className="mt-2 max-w-md text-ink-soft">
            Choisissez le parcours qui vous correspond. L&apos;accès est activé
            après validation par l&apos;équipe.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <Link
            href="/adhesion/mentore"
            className="group rounded-3xl border-2 border-gold-200 bg-gold-50/50 p-7 transition-colors hover:border-gold"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold text-navy-800">
              <Icon name="graduation" className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-xl font-semibold text-navy">
              Je suis un jeune
            </h2>
            <p className="mt-1 text-sm text-ink-soft">
              Créer un compte mentoré gratuit et accéder aux ressources dédiées.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-navy group-hover:text-gold-600">
              Continuer <Icon name="arrowRight" className="h-4 w-4" />
            </span>
          </Link>

          <Link
            href="/adhesion/mentor"
            className="group rounded-3xl border-2 border-navy-100 bg-navy-50/40 p-7 transition-colors hover:border-navy"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold">
              <Icon name="handshake" className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-xl font-semibold text-navy">
              Je veux mentorer
            </h2>
            <p className="mt-1 text-sm text-ink-soft">
              Adhérer comme mentor et régler la cotisation en ligne.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-navy group-hover:text-gold-600">
              Continuer <Icon name="arrowRight" className="h-4 w-4" />
            </span>
          </Link>
        </div>

        <p className="mt-8 text-center text-sm text-ink-soft">
          Déjà membre ?{" "}
          <Link href="/connexion" className="font-semibold text-ocean-700 underline">
            Se connecter
          </Link>
        </p>
      </Container>
    </div>
  );
}
