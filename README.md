# Taure'a Maōhi Transformers — Site web

Site de l'association de mentorat **Taure'a Maōhi Transformers**, qui accompagne
les jeunes māʻohi de Polynésie dans leur parcours (études, orientation,
insertion). Construit avec **Next.js 16 (App Router) + React 19 + Tailwind CSS v4**.

## Démarrer

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

Autres scripts : `npm run build` (production), `npm run start`, `npm run lint`.

## Identité visuelle

- **Couleurs** (logo) : marine `#1B2A5B`, or `#D9A441`, crème `#FAF5E9`, océan `#2E7DA0`
- **Typographies** : `Fraunces` (titres) + `Mulish` (texte) via `next/font`
- Tokens définis dans [`app/globals.css`](app/globals.css) (`@theme`)
- Pour utiliser le logo officiel : déposer `public/logo.png` puis remplacer
  `<Emblem/>` par un `<Image/>` dans [`components/Logo.tsx`](components/Logo.tsx)

## Arborescence des pages

```
app/
├─ (public)/                 → chrome public (navbar + footer)
│  ├─ page.tsx               → Accueil
│  ├─ a-propos/              → L'association
│  ├─ mentorat/              → Le mentorat (étapes, bénéfices, appariement)
│  ├─ blog/ + [slug]/        → Actualités
│  ├─ evenements/ + [slug]/  → Agenda + inscription
│  ├─ ressources/            → Ressources publiques
│  ├─ adhesion/              → Adhésion (vue d'ensemble)
│  │  ├─ mentore/            → Création compte jeune (gratuit, RGPD/parental)
│  │  └─ mentor/             → Adhésion + paiement cotisation (3 étapes)
│  ├─ contact/  recherche/  aide/
│  ├─ connexion/  inscription/  mot-de-passe-oublie/
│  ├─ chartes/[slug]/        → mentorat · utilisation · règlement · engagement · éthique
│  ├─ mentions-legales/  confidentialite/  documents/
├─ espace-mentore/           → Espace privé Jeune (dashboard, objectifs, agenda,
│                              ressources, messagerie, forum)
├─ espace-mentor/            → Espace privé Mentor (mentorés, outils, ressources,
│                              messagerie, forum/intervision)
└─ admin/                    → Administration (inscriptions, paiements, membres,
                               contenu, e-mails automatiques)
```

## État du projet

✅ **Front-end complet** : toutes les pages publiques et privées, design responsive
et accessible (skip-link, focus visibles, labels de formulaires, contrastes).

⚠️ **À brancher pour la mise en production** (non inclus, ce sont des maquettes
fonctionnelles côté interface) :

1. **Authentification & comptes** — connexion, inscription, récupération de mot de
   passe, sessions, rôles (mentoré / mentor / admin). Ex. NextAuth/Auth.js.
2. **Base de données** — membres, binômes, objectifs, messages, forum, contenu.
   Les données sont actuellement des jeux de démonstration dans `lib/`.
3. **Validation des accès** — espace mentoré activé après validation équipe ;
   espace mentor après validation + paiement.
4. **Paiement en ligne** — intégrer un prestataire (Stripe / PayZen) dans
   [`app/(public)/adhesion/mentor`](<app/(public)/adhesion/mentor/page.tsx>).
5. **E-mails automatiques** — envoi à la création du compte mentoré et à
   l'adhésion payée du mentor (cf. `admin/emails`). Ex. Resend / SMTP.
6. **Recherche** — index simple côté serveur dans `app/(public)/recherche`,
   à remplacer par une vraie recherche full-text si besoin.
7. **Documents** — déposer les PDF dans `public/documents/` et relier les boutons.
8. **RGPD** — faire valider juridiquement les chartes (textes-cadres dans `lib/legal.ts`).

## Organisation du code

- `components/` — composants partagés (Navbar, Footer, UI, formulaires, dashboard,
  messagerie, forum, icônes SVG, emblème)
- `lib/` — configuration (`site.ts`), contenus de démo (`content.ts`), textes
  juridiques (`legal.ts`), helpers (`format.ts`)
