/** Contenus de démonstration. À remplacer par un CMS / une base de données. */

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Mon mentor m'a aidée à croire en mon projet d'études en métropole. J'ai aujourd'hui une bourse et un cap clair.",
    name: "Hina, 18 ans",
    role: "Mentorée — Lycée de Papara",
  },
  {
    quote:
      "Accompagner un jeune, c'est transmettre ce que la vie m'a appris. Je reçois autant que je donne.",
    name: "Teva, 42 ans",
    role: "Mentor — Ingénieur",
  },
  {
    quote:
      "Grâce aux ateliers et au suivi régulier, j'ai trouvé mon premier stage. Le réseau change tout.",
    name: "Manoa, 20 ans",
    role: "Mentoré — BTS Commerce",
  },
];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readingTime: number;
};

export const posts: Post[] = [
  {
    slug: "rentree-mentorat-2026",
    title: "Lancement de la saison de mentorat 2026",
    excerpt:
      "Les inscriptions sont ouvertes : découvrez le calendrier, les ateliers et comment rejoindre la nouvelle promotion de mentorés.",
    date: "2026-05-28",
    category: "Association",
    readingTime: 4,
  },
  {
    slug: "5-conseils-orientation",
    title: "5 conseils pour réussir son orientation après le bac",
    excerpt:
      "Parcoursup, formations locales, mobilité : nos mentors partagent leurs repères pour faire des choix éclairés.",
    date: "2026-05-12",
    category: "Orientation",
    readingTime: 6,
  },
  {
    slug: "portrait-mentor-teva",
    title: "Portrait : Teva, mentor depuis trois ans",
    excerpt:
      "Rencontre avec un bénévole qui a accompagné douze jeunes vers l'enseignement supérieur et l'emploi.",
    date: "2026-04-30",
    category: "Portraits",
    readingTime: 5,
  },
  {
    slug: "atelier-cv-lettre",
    title: "Atelier CV & lettre de motivation : retour en images",
    excerpt:
      "Une après-midi pour outiller les jeunes face aux recruteurs. Modèles et fiches à télécharger dans l'espace ressources.",
    date: "2026-04-15",
    category: "Événements",
    readingTime: 3,
  },
];

export type EventItem = {
  slug: string;
  title: string;
  date: string;
  time: string;
  location: string;
  type: string;
  description: string;
  registration: boolean;
};

export const events: EventItem[] = [
  {
    slug: "soiree-rencontre-mentors",
    title: "Soirée rencontre mentors / mentorés",
    date: "2026-06-20",
    time: "18h00 – 20h30",
    location: "Maison de la culture, Papeete",
    type: "Rencontre",
    description:
      "Une soirée conviviale pour faire connaissance, lancer les binômes et présenter le programme de l'année.",
    registration: true,
  },
  {
    slug: "atelier-orientation-juillet",
    title: "Atelier orientation & Parcoursup",
    date: "2026-07-05",
    time: "09h00 – 12h00",
    location: "En ligne (visioconférence)",
    type: "Atelier",
    description:
      "Décrypter les filières, construire ses vœux et préparer ses dossiers avec l'aide des mentors.",
    registration: true,
  },
  {
    slug: "forum-metiers-2026",
    title: "Forum des métiers māʻohi",
    date: "2026-09-14",
    time: "08h30 – 16h00",
    location: "Lycée-collège, Pirae",
    type: "Forum",
    description:
      "Professionnels, anciens mentorés et entreprises partenaires à la rencontre des jeunes.",
    registration: false,
  },
];

export type Member = {
  name: string;
  role: string;
  initials: string;
};

export const team: Member[] = [
  { name: "Vaiana T.", role: "Présidente", initials: "VT" },
  { name: "Teiva M.", role: "Vice-président", initials: "TM" },
  { name: "Heimana R.", role: "Coordinatrice mentorat", initials: "HR" },
  { name: "Moana F.", role: "Trésorier", initials: "MF" },
  { name: "Poema L.", role: "Responsable partenariats", initials: "PL" },
  { name: "Tamatoa V.", role: "Responsable communication", initials: "TV" },
];

export const partners: string[] = [
  "Pays / Polynésie française",
  "Mission locale",
  "Université de la Polynésie française",
  "CCISM",
  "Lycées partenaires",
  "Entreprises mécènes",
];

export type Resource = {
  title: string;
  description: string;
  type: "Fiche" | "Vidéo" | "Modèle" | "Guide";
  access: "public" | "mentore" | "mentor";
};

export const resources: Resource[] = [
  {
    title: "Modèle de CV commenté",
    description: "Un CV type annoté, prêt à personnaliser.",
    type: "Modèle",
    access: "public",
  },
  {
    title: "Fiche métier : les filières du numérique",
    description: "Débouchés, formations et compétences clés.",
    type: "Fiche",
    access: "public",
  },
  {
    title: "Préparer son premier entretien",
    description: "Vidéo de 12 minutes avec mises en situation.",
    type: "Vidéo",
    access: "mentore",
  },
  {
    title: "Guide du mentor : la première séance",
    description: "Cadre, posture et trame d'entretien.",
    type: "Guide",
    access: "mentor",
  },
];
