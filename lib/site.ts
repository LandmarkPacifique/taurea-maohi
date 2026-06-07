/** Configuration centrale du site Taure'a Maōhi Transformers. */

export const site = {
  name: "Taure'a Maōhi Transformers",
  shortName: "Taure'a Maōhi",
  tagline: "Accompagner les jeunes māʻohi vers leur avenir",
  email: "contact@taurea-maohi.pf",
  phone: "+689 40 00 00 00",
  address: "Papeete, Tahiti, Polynésie française",
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
  },
} as const;

export type NavLink = {
  label: string;
  href: string;
  description?: string;
};

/** Navigation principale (espace public). */
export const mainNav: NavLink[] = [
  { label: "Accueil", href: "/" },
  { label: "L'association", href: "/a-propos" },
  { label: "Le mentorat", href: "/mentorat" },
  { label: "Actualités", href: "/blog" },
  { label: "Événements", href: "/evenements" },
  { label: "Ressources", href: "/ressources" },
  { label: "Contact", href: "/contact" },
];

/** Liens d'action (CTA + connexion). */
export const adhesionNav: NavLink[] = [
  {
    label: "Devenir mentoré",
    href: "/adhesion/mentore",
    description: "Jeune accompagné — création de compte gratuit",
  },
  {
    label: "Devenir mentor",
    href: "/adhesion/mentor",
    description: "Bénévole accompagnateur — adhésion + cotisation",
  },
  {
    label: "Adhérer",
    href: "/adhesion",
    description: "Toutes les modalités d'adhésion",
  },
];

/** Pages légales & chartes. */
export const legalNav: NavLink[] = [
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Politique de confidentialité & RGPD", href: "/confidentialite" },
  { label: "Charte du mentorat", href: "/chartes/mentorat" },
  { label: "Charte d'utilisation du site", href: "/chartes/utilisation" },
  { label: "Règlement intérieur", href: "/chartes/reglement-interieur" },
  { label: "Charte d'engagement", href: "/chartes/engagement" },
  {
    label: "Charte éthique & protection des jeunes",
    href: "/chartes/ethique",
  },
  { label: "Documents téléchargeables", href: "/documents" },
];

/** Sous-navigation des espaces privés. */
export const espaceMentoreNav: NavLink[] = [
  { label: "Tableau de bord", href: "/espace-mentore" },
  { label: "Objectifs & suivi", href: "/espace-mentore/objectifs" },
  { label: "Agenda", href: "/espace-mentore/agenda" },
  { label: "Ressources jeunes", href: "/espace-mentore/ressources" },
  { label: "Messagerie", href: "/espace-mentore/messagerie" },
  { label: "Forum", href: "/espace-mentore/forum" },
];

export const espaceMentorNav: NavLink[] = [
  { label: "Tableau de bord", href: "/espace-mentor" },
  { label: "Mes mentorés", href: "/espace-mentor/mentores" },
  { label: "Outils d'accompagnement", href: "/espace-mentor/outils" },
  { label: "Ressources mentors", href: "/espace-mentor/ressources" },
  { label: "Messagerie", href: "/espace-mentor/messagerie" },
  { label: "Forum & intervision", href: "/espace-mentor/forum" },
];

export const adminNav: NavLink[] = [
  { label: "Vue d'ensemble", href: "/admin" },
  { label: "Inscriptions", href: "/admin/inscriptions" },
  { label: "Paiements", href: "/admin/paiements" },
  { label: "Membres", href: "/admin/membres" },
  { label: "Contenu & blog", href: "/admin/contenu" },
  { label: "Emails automatiques", href: "/admin/emails" },
];
