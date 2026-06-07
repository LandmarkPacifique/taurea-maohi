"use client";

import { useState } from "react";
import { Container, Badge } from "@/components/ui";
import Icon from "@/components/Icon";
import { Field, TextareaField, SelectField, CheckboxField } from "@/components/Forms";
import { site } from "@/lib/site";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="py-12 sm:py-16">
      <Container className="grid gap-10 lg:grid-cols-[1fr_360px] lg:items-start">
        {/* Formulaire */}
        <div>
          <Badge tone="gold">Contact</Badge>
          <h1 className="mt-3 font-display text-3xl font-semibold text-navy sm:text-4xl">
            Une question ? Écrivez-nous
          </h1>
          <p className="mt-3 max-w-xl text-ink-soft">
            Que vous soyez jeune, parent, mentor ou partenaire, l&apos;équipe
            vous répond dans les meilleurs délais.
          </p>

          {sent ? (
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-gold-200 bg-gold-50 p-6">
              <Icon name="check" className="mt-0.5 h-6 w-6 text-gold-700" />
              <div>
                <p className="font-semibold text-navy">Message envoyé !</p>
                <p className="text-sm text-ink-soft">
                  Merci pour votre message. Nous revenons vers vous très vite à
                  l&apos;adresse indiquée.
                </p>
              </div>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="mt-8 space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Prénom" name="prenom" required autoComplete="given-name" />
                <Field label="Nom" name="nom" required autoComplete="family-name" />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="E-mail" name="email" type="email" required autoComplete="email" />
                <Field label="Téléphone" name="tel" type="tel" />
              </div>
              <SelectField
                label="Vous êtes"
                name="profil"
                required
                options={["Un jeune", "Un parent", "Un futur mentor", "Un partenaire", "Autre"]}
              />
              <Field label="Sujet" name="sujet" required />
              <TextareaField
                label="Votre message"
                name="message"
                required
                rows={5}
                placeholder="Décrivez votre demande…"
              />
              <CheckboxField name="rgpd-contact" required>
                J&apos;accepte que mes données soient traitées pour répondre à ma
                demande, conformément à la{" "}
                <a href="/confidentialite" className="font-semibold text-ocean-700 underline">
                  politique de confidentialité
                </a>
                .
              </CheckboxField>
              <button
                type="submit"
                className="cursor-pointer rounded-full bg-navy px-7 py-3 font-semibold text-cream transition-colors hover:bg-navy-700"
              >
                Envoyer le message
              </button>
            </form>
          )}
        </div>

        {/* Coordonnées */}
        <aside className="space-y-4">
          <div className="rounded-3xl border border-cream-300 bg-cream-100 p-6">
            <h2 className="font-display text-lg font-semibold text-navy">
              Coordonnées
            </h2>
            <ul className="mt-4 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Icon name="mapPin" className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                <span className="text-ink-soft">{site.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Icon name="mail" className="h-5 w-5 shrink-0 text-gold-600" />
                <a href={`mailto:${site.email}`} className="text-ink-soft hover:text-navy">
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Icon name="phone" className="h-5 w-5 shrink-0 text-gold-600" />
                <a href={`tel:${site.phone}`} className="text-ink-soft hover:text-navy">
                  {site.phone}
                </a>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl border border-cream-300 bg-white/70 p-6">
            <h2 className="font-display text-lg font-semibold text-navy">
              Besoin d&apos;aide ?
            </h2>
            <p className="mt-2 text-sm text-ink-soft">
              Consultez notre page d&apos;aide pour les questions fréquentes sur
              l&apos;adhésion, la connexion et les espaces privés.
            </p>
            <a
              href="/aide"
              className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-ocean-700 hover:text-ocean-600"
            >
              Centre d&apos;aide <Icon name="arrowRight" className="h-4 w-4" />
            </a>
          </div>
        </aside>
      </Container>
    </div>
  );
}
