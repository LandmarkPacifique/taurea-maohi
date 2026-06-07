"use client";

import { useState } from "react";
import Link from "next/link";
import { Container, Badge } from "@/components/ui";
import Icon from "@/components/Icon";
import { Field, SelectField, TextareaField, CheckboxField } from "@/components/Forms";

export default function MentoreSignupPage() {
  const [isMinor, setIsMinor] = useState(false);
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <Container className="max-w-2xl py-20 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold text-navy-800">
          <Icon name="check" className="h-8 w-8" />
        </div>
        <h1 className="mt-6 font-display text-3xl font-semibold text-navy">
          Demande envoyée !
        </h1>
        <p className="mt-3 text-ink-soft">
          Votre compte mentoré a été créé et est en attente de validation par
          l&apos;équipe. Vous recevrez un{" "}
          <strong className="text-navy">e-mail automatique de confirmation</strong>{" "}
          dès l&apos;activation, qui vous donnera accès à votre espace et aux
          ressources dédiées.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link
            href="/"
            className="rounded-full border-2 border-navy px-5 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-cream"
          >
            Retour à l&apos;accueil
          </Link>
          <Link
            href="/connexion"
            className="rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-cream hover:bg-navy-700"
          >
            Aller à la connexion
          </Link>
        </div>
      </Container>
    );
  }

  return (
    <div className="py-12 sm:py-16">
      <Container className="max-w-3xl">
        <Badge tone="gold">Espace jeune · Gratuit</Badge>
        <h1 className="mt-3 font-display text-3xl font-semibold text-navy sm:text-4xl">
          Créer mon compte mentoré
        </h1>
        <p className="mt-3 text-ink-soft">
          Remplissez ce formulaire pour rejoindre le programme. Votre compte sera
          activé après validation par l&apos;équipe.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
          className="mt-8 space-y-8"
        >
          {/* Identité */}
          <fieldset className="space-y-5 rounded-3xl border border-cream-300 bg-white/70 p-6">
            <legend className="px-2 font-display text-lg font-semibold text-navy">
              Mes informations
            </legend>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Prénom" name="prenom" required autoComplete="given-name" />
              <Field label="Nom" name="nom" required autoComplete="family-name" />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Date de naissance" name="naissance" type="date" required />
              <SelectField
                label="Situation"
                name="situation"
                required
                options={["Collège", "Lycée", "Études supérieures", "En recherche", "Autre"]}
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="E-mail" name="email" type="email" required autoComplete="email" />
              <Field label="Téléphone" name="tel" type="tel" />
            </div>
            <Field label="Commune" name="commune" />
          </fieldset>

          {/* Projet */}
          <fieldset className="space-y-5 rounded-3xl border border-cream-300 bg-white/70 p-6">
            <legend className="px-2 font-display text-lg font-semibold text-navy">
              Mon projet
            </legend>
            <TextareaField
              label="Mes objectifs et attentes"
              name="objectifs"
              placeholder="Études visées, métiers qui m'intéressent, ce que j'attends d'un mentor…"
              rows={4}
            />
            <SelectField
              label="Domaine d'intérêt principal"
              name="domaine"
              options={[
                "Numérique / Informatique",
                "Santé / Social",
                "Commerce / Gestion",
                "Métiers de la mer",
                "Arts / Culture",
                "Tourisme / Hôtellerie",
                "Autre",
              ]}
            />
          </fieldset>

          {/* Compte */}
          <fieldset className="space-y-5 rounded-3xl border border-cream-300 bg-white/70 p-6">
            <legend className="px-2 font-display text-lg font-semibold text-navy">
              Mes identifiants
            </legend>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Mot de passe"
                name="password"
                type="password"
                required
                hint="8 caractères minimum"
                autoComplete="new-password"
              />
              <Field
                label="Confirmer le mot de passe"
                name="password2"
                type="password"
                required
                autoComplete="new-password"
              />
            </div>
          </fieldset>

          {/* Mineur */}
          <fieldset className="space-y-5 rounded-3xl border border-cream-300 bg-cream-100 p-6">
            <legend className="px-2 font-display text-lg font-semibold text-navy">
              Représentant légal
            </legend>
            <label className="flex cursor-pointer items-start gap-3 text-sm text-ink-soft">
              <input
                type="checkbox"
                checked={isMinor}
                onChange={(e) => setIsMinor(e.target.checked)}
                className="mt-0.5 h-5 w-5 cursor-pointer rounded accent-navy"
              />
              <span>
                Je suis <strong className="text-navy">mineur·e</strong> (moins de
                18 ans) — une autorisation parentale est nécessaire.
              </span>
            </label>

            {isMinor && (
              <div className="space-y-5 border-t border-cream-300 pt-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Nom du représentant légal" name="parent-nom" required={isMinor} />
                  <Field
                    label="E-mail du représentant"
                    name="parent-email"
                    type="email"
                    required={isMinor}
                  />
                </div>
                <CheckboxField name="autorisation-parentale" required={isMinor}>
                  En tant que représentant légal, j&apos;autorise la participation
                  du mineur au programme de mentorat et j&apos;accepte la{" "}
                  <Link href="/chartes/ethique" className="font-semibold text-ocean-700 underline">
                    charte éthique &amp; protection des jeunes
                  </Link>{" "}
                  (l&apos;autorisation parentale signée pourra être demandée).
                </CheckboxField>
                <CheckboxField name="rgpd-parental" required={isMinor}>
                  Je consens, en tant que représentant légal, au traitement des
                  données personnelles du mineur (consentement parental RGPD).
                </CheckboxField>
              </div>
            )}
          </fieldset>

          {/* Chartes & RGPD */}
          <fieldset className="space-y-4 rounded-3xl border border-cream-300 bg-white/70 p-6">
            <legend className="px-2 font-display text-lg font-semibold text-navy">
              Engagements
            </legend>
            <CheckboxField name="charte-mentore" required>
              J&apos;accepte la{" "}
              <Link href="/chartes/engagement" className="font-semibold text-ocean-700 underline">
                charte d&apos;engagement des mentorés
              </Link>{" "}
              et le{" "}
              <Link href="/chartes/reglement-interieur" className="font-semibold text-ocean-700 underline">
                règlement intérieur
              </Link>
              .
            </CheckboxField>
            <CheckboxField name="rgpd-mentore" required>
              J&apos;ai lu et j&apos;accepte la{" "}
              <Link href="/confidentialite" className="font-semibold text-ocean-700 underline">
                politique de confidentialité &amp; RGPD
              </Link>
              .
            </CheckboxField>
          </fieldset>

          <button
            type="submit"
            className="w-full cursor-pointer rounded-full bg-gold px-7 py-3.5 font-semibold text-navy-800 transition-colors hover:bg-gold-300"
          >
            Créer mon compte et envoyer ma demande
          </button>
          <p className="text-center text-xs text-ink-soft">
            Votre demande sera examinée par l&apos;équipe. Un e-mail vous sera
            envoyé à l&apos;activation du compte.
          </p>
        </form>
      </Container>
    </div>
  );
}
