"use client";

import { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui";
import Icon from "@/components/Icon";
import { Field } from "@/components/Forms";

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="py-12 sm:py-16">
      <Container className="max-w-md">
        <div className="rounded-3xl border border-cream-300 bg-white/80 p-8 shadow-sm">
          {sent ? (
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold text-navy-800">
                <Icon name="mail" className="h-7 w-7" />
              </div>
              <h1 className="mt-5 font-display text-2xl font-semibold text-navy">
                Vérifiez vos e-mails
              </h1>
              <p className="mt-2 text-sm text-ink-soft">
                Si un compte existe pour cette adresse, vous recevrez un lien de
                réinitialisation dans quelques minutes.
              </p>
              <Link
                href="/connexion"
                className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-ocean-700 hover:text-ocean-600"
              >
                <Icon name="arrowRight" className="h-4 w-4 rotate-180" />
                Retour à la connexion
              </Link>
            </div>
          ) : (
            <>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold">
                <Icon name="lock" className="h-6 w-6" />
              </div>
              <h1 className="mt-4 font-display text-2xl font-semibold text-navy">
                Mot de passe oublié
              </h1>
              <p className="mt-2 text-sm text-ink-soft">
                Saisissez votre adresse e-mail et nous vous enverrons un lien
                pour réinitialiser votre mot de passe.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="mt-6 space-y-5"
              >
                <Field
                  label="E-mail"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="vous@exemple.pf"
                />
                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-full bg-navy px-7 py-3 font-semibold text-cream transition-colors hover:bg-navy-700"
                >
                  Envoyer le lien
                </button>
              </form>
              <Link
                href="/connexion"
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-ocean-700 hover:text-ocean-600"
              >
                <Icon name="arrowRight" className="h-4 w-4 rotate-180" />
                Retour à la connexion
              </Link>
            </>
          )}
        </div>
      </Container>
    </div>
  );
}
