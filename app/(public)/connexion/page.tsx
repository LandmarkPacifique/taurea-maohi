"use client";

import Link from "next/link";
import { Container } from "@/components/ui";
import Icon from "@/components/Icon";
import { Emblem } from "@/components/Logo";
import { Field, CheckboxField } from "@/components/Forms";

export default function LoginPage() {
  return (
    <div className="py-12 sm:py-16">
      <Container className="max-w-md">
        <div className="rounded-3xl border border-cream-300 bg-white/80 p-8 shadow-sm">
          <div className="flex flex-col items-center text-center">
            <Emblem className="h-14 w-14" />
            <h1 className="mt-4 font-display text-2xl font-semibold text-navy">
              Connexion
            </h1>
            <p className="mt-1 text-sm text-ink-soft">
              Accédez à votre espace mentoré, mentor ou administration.
            </p>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-7 space-y-5"
          >
            <Field
              label="E-mail"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="vous@exemple.pf"
            />
            <Field
              label="Mot de passe"
              name="password"
              type="password"
              required
              autoComplete="current-password"
            />
            <div className="flex items-center justify-between">
              <CheckboxField name="remember">Se souvenir de moi</CheckboxField>
              <Link
                href="/mot-de-passe-oublie"
                className="text-sm font-semibold text-ocean-700 hover:text-ocean-600"
              >
                Mot de passe oublié ?
              </Link>
            </div>
            <button
              type="submit"
              className="w-full cursor-pointer rounded-full bg-navy px-7 py-3 font-semibold text-cream transition-colors hover:bg-navy-700"
            >
              Se connecter
            </button>
          </form>

          <div className="mt-6 rounded-2xl bg-cream-100 p-4 text-center text-sm text-ink-soft">
            Accès de démonstration aux espaces :
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              <Link
                href="/espace-mentore"
                className="rounded-full bg-gold px-3 py-1.5 text-xs font-semibold text-navy-800 hover:bg-gold-300"
              >
                Espace mentoré
              </Link>
              <Link
                href="/espace-mentor"
                className="rounded-full bg-navy px-3 py-1.5 text-xs font-semibold text-cream hover:bg-navy-700"
              >
                Espace mentor
              </Link>
              <Link
                href="/admin"
                className="rounded-full border border-navy px-3 py-1.5 text-xs font-semibold text-navy hover:bg-navy hover:text-cream"
              >
                Administration
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-ink-soft">
          Pas encore de compte ?{" "}
          <Link href="/adhesion" className="font-semibold text-ocean-700 underline">
            Adhérer
          </Link>
        </p>
        <p className="mt-2 flex items-center justify-center gap-1.5 text-center text-xs text-ink-soft">
          <Icon name="lock" className="h-3.5 w-3.5" />
          Connexion sécurisée — vos données sont protégées.
        </p>
      </Container>
    </div>
  );
}
