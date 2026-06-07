"use client";

import { useState } from "react";
import Link from "next/link";
import { Container, Badge } from "@/components/ui";
import Icon from "@/components/Icon";
import { Field, SelectField, TextareaField, CheckboxField } from "@/components/Forms";

const COTISATION = 5000; // XPF — montant indicatif

export default function MentorSignupPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);

  return (
    <div className="py-12 sm:py-16">
      <Container className="max-w-3xl">
        <Badge tone="navy">Bénévole · Adhésion + cotisation</Badge>
        <h1 className="mt-3 font-display text-3xl font-semibold text-navy sm:text-4xl">
          Devenir mentor
        </h1>
        <p className="mt-3 text-ink-soft">
          Deux étapes : votre dossier d&apos;adhésion, puis le paiement sécurisé
          de la cotisation. Votre espace est activé après validation et paiement.
        </p>

        {/* Indicateur d'étapes */}
        <ol className="mt-8 flex items-center gap-2">
          {[
            { n: 1, label: "Adhésion" },
            { n: 2, label: "Paiement" },
            { n: 3, label: "Confirmation" },
          ].map((s, i) => (
            <li key={s.n} className="flex flex-1 items-center gap-2">
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                  step >= s.n ? "bg-navy text-cream" : "bg-cream-200 text-ink-soft"
                }`}
              >
                {step > s.n ? <Icon name="check" className="h-4 w-4" /> : s.n}
              </span>
              <span
                className={`text-sm font-semibold ${
                  step >= s.n ? "text-navy" : "text-ink-soft"
                }`}
              >
                {s.label}
              </span>
              {i < 2 && <span className="h-px flex-1 bg-cream-300" />}
            </li>
          ))}
        </ol>

        {/* Étape 1 — Adhésion */}
        {step === 1 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep(2);
            }}
            className="mt-8 space-y-8"
          >
            <fieldset className="space-y-5 rounded-3xl border border-cream-300 bg-white/70 p-6">
              <legend className="px-2 font-display text-lg font-semibold text-navy">
                Mes informations
              </legend>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Prénom" name="prenom" required autoComplete="given-name" />
                <Field label="Nom" name="nom" required autoComplete="family-name" />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="E-mail" name="email" type="email" required autoComplete="email" />
                <Field label="Téléphone" name="tel" type="tel" required />
              </div>
              <Field label="Profession / domaine d'expertise" name="metier" required />
              <SelectField
                label="Disponibilité"
                name="dispo"
                required
                options={[
                  "1 à 2 h par semaine",
                  "1 à 2 h par mois",
                  "Quelques heures par trimestre",
                  "À définir",
                ]}
              />
              <TextareaField
                label="Motivation"
                name="motivation"
                placeholder="Pourquoi souhaitez-vous devenir mentor ? Quels jeunes aimeriez-vous accompagner ?"
                rows={4}
              />
            </fieldset>

            <fieldset className="space-y-4 rounded-3xl border border-cream-300 bg-white/70 p-6">
              <legend className="px-2 font-display text-lg font-semibold text-navy">
                Engagements
              </legend>
              <CheckboxField name="charte-mentor" required>
                J&apos;accepte la{" "}
                <Link href="/chartes/mentorat" className="font-semibold text-ocean-700 underline">
                  charte du mentorat
                </Link>
                , la{" "}
                <Link href="/chartes/engagement" className="font-semibold text-ocean-700 underline">
                  charte d&apos;engagement
                </Link>{" "}
                et la{" "}
                <Link href="/chartes/ethique" className="font-semibold text-ocean-700 underline">
                  charte éthique &amp; protection des jeunes
                </Link>
                .
              </CheckboxField>
              <CheckboxField name="reglement-mentor" required>
                J&apos;accepte le{" "}
                <Link href="/chartes/reglement-interieur" className="font-semibold text-ocean-700 underline">
                  règlement intérieur
                </Link>{" "}
                et la{" "}
                <Link href="/confidentialite" className="font-semibold text-ocean-700 underline">
                  politique de confidentialité &amp; RGPD
                </Link>
                .
              </CheckboxField>
            </fieldset>

            <button
              type="submit"
              className="w-full cursor-pointer rounded-full bg-navy px-7 py-3.5 font-semibold text-cream transition-colors hover:bg-navy-700"
            >
              Continuer vers le paiement
            </button>
          </form>
        )}

        {/* Étape 2 — Paiement */}
        {step === 2 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep(3);
            }}
            className="mt-8 space-y-6"
          >
            <div className="rounded-3xl border border-cream-300 bg-cream-100 p-6">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-navy">Cotisation annuelle mentor</span>
                <span className="font-display text-xl font-semibold text-navy">
                  {COTISATION.toLocaleString("fr-FR")} XPF
                </span>
              </div>
              <p className="mt-2 text-sm text-ink-soft">
                Montant indicatif. Le paiement réel sera traité par un
                prestataire sécurisé (ex. Stripe / PayZen).
              </p>
            </div>

            <fieldset className="space-y-5 rounded-3xl border border-cream-300 bg-white/70 p-6">
              <legend className="flex items-center gap-2 px-2 font-display text-lg font-semibold text-navy">
                <Icon name="lock" className="h-5 w-5 text-gold-600" />
                Paiement sécurisé
              </legend>
              <Field label="Titulaire de la carte" name="card-name" required />
              <Field
                label="Numéro de carte"
                name="card-number"
                placeholder="0000 0000 0000 0000"
                required
                autoComplete="cc-number"
              />
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Expiration" name="card-exp" placeholder="MM/AA" required />
                <Field label="CVC" name="card-cvc" placeholder="123" required />
              </div>
              <p className="flex items-center gap-2 text-xs text-ink-soft">
                <Icon name="shield" className="h-4 w-4 text-ocean-700" />
                Démo — aucune donnée bancaire n&apos;est réellement transmise.
                Intégrez ici votre prestataire de paiement.
              </p>
            </fieldset>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="cursor-pointer rounded-full border-2 border-navy px-5 py-2.5 text-sm font-semibold text-navy hover:bg-navy hover:text-cream"
              >
                Retour
              </button>
              <button
                type="submit"
                className="flex-1 cursor-pointer rounded-full bg-gold px-7 py-3 font-semibold text-navy-800 transition-colors hover:bg-gold-300"
              >
                Payer {COTISATION.toLocaleString("fr-FR")} XPF
              </button>
            </div>
          </form>
        )}

        {/* Étape 3 — Confirmation */}
        {step === 3 && (
          <div className="mt-10 rounded-3xl border border-gold-200 bg-gold-50 p-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold text-navy-800">
              <Icon name="check" className="h-8 w-8" />
            </div>
            <h2 className="mt-5 font-display text-2xl font-semibold text-navy">
              Adhésion confirmée — merci !
            </h2>
            <p className="mx-auto mt-3 max-w-md text-ink-soft">
              Votre cotisation a été enregistrée. Un{" "}
              <strong className="text-navy">e-mail de confirmation automatique</strong>{" "}
              vous est envoyé. Après validation par l&apos;équipe, vous accéderez
              à votre espace mentor.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Link
                href="/connexion"
                className="rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-cream hover:bg-navy-700"
              >
                Accéder à mon espace
              </Link>
              <Link
                href="/"
                className="rounded-full border-2 border-navy px-5 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-cream"
              >
                Accueil
              </Link>
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}
