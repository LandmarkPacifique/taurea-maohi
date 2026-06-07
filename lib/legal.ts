/**
 * Contenu des chartes et documents juridiques.
 * Textes-cadres à faire valider juridiquement avant publication.
 */

export type LegalSection = { heading?: string; paragraphs?: string[]; list?: string[] };

export type LegalDoc = {
  slug: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

export const legalDocs: Record<string, LegalDoc> = {
  mentorat: {
    slug: "mentorat",
    title: "Charte du mentorat",
    updated: "2026-01-01",
    intro:
      "Cette charte définit l'esprit et le cadre du mentorat proposé par Taure'a Maōhi Transformers.",
    sections: [
      {
        heading: "Objet du mentorat",
        paragraphs: [
          "Le mentorat est une relation d'accompagnement bénévole entre un mentor expérimenté et un jeune mentoré, dans le respect mutuel et la bienveillance.",
        ],
      },
      {
        heading: "Principes fondamentaux",
        list: [
          "Gratuité de l'accompagnement pour le jeune.",
          "Respect, écoute et absence de jugement.",
          "Confidentialité des échanges.",
          "Régularité et fiabilité des rencontres.",
          "Valorisation de la culture et de l'identité māʻohi.",
        ],
      },
      {
        heading: "Rôle du mentor",
        paragraphs: [
          "Le mentor guide, encourage et ouvre des perspectives, sans se substituer aux parents, aux enseignants ou aux professionnels (orientation, santé, social).",
        ],
      },
      {
        heading: "Rôle du mentoré",
        paragraphs: [
          "Le mentoré s'implique activement, exprime ses besoins et respecte les engagements pris avec son mentor et l'association.",
        ],
      },
    ],
  },
  utilisation: {
    slug: "utilisation",
    title: "Charte d'utilisation du site",
    updated: "2026-01-01",
    intro:
      "Conditions d'utilisation du site et des espaces privés de l'association.",
    sections: [
      {
        heading: "Accès au site",
        paragraphs: [
          "L'accès aux espaces publics est libre. L'accès aux espaces privés (mentoré, mentor) est réservé aux membres validés.",
        ],
      },
      {
        heading: "Comportement attendu",
        list: [
          "Respecter les autres membres dans les messageries et forums.",
          "Ne pas publier de contenu illégal, haineux ou diffamatoire.",
          "Préserver la confidentialité des informations partagées.",
          "Signaler tout comportement inapproprié à l'équipe.",
        ],
      },
      {
        heading: "Compte et sécurité",
        paragraphs: [
          "Chaque membre est responsable de la confidentialité de ses identifiants et des activités réalisées depuis son compte.",
        ],
      },
    ],
  },
  "reglement-interieur": {
    slug: "reglement-interieur",
    title: "Règlement intérieur",
    updated: "2026-01-01",
    intro:
      "Le règlement intérieur précise le fonctionnement de l'association et les règles de vie commune.",
    sections: [
      {
        heading: "Adhésion",
        paragraphs: [
          "L'adhésion est soumise à la validation de l'équipe. Pour les mentors, elle implique le paiement d'une cotisation annuelle.",
        ],
      },
      {
        heading: "Engagements des membres",
        list: [
          "Respecter les statuts et les chartes de l'association.",
          "Participer dans un esprit de coopération et de respect.",
          "Informer l'association de tout changement de situation.",
        ],
      },
      {
        heading: "Manquements",
        paragraphs: [
          "Tout manquement grave peut entraîner une suspension ou une exclusion, après examen par le bureau.",
        ],
      },
    ],
  },
  engagement: {
    slug: "engagement",
    title: "Charte d'engagement des mentorés et mentors",
    updated: "2026-01-01",
    intro:
      "Les engagements réciproques qui scellent la relation de mentorat.",
    sections: [
      {
        heading: "Le mentoré s'engage à",
        list: [
          "Participer régulièrement et activement aux rencontres.",
          "Se fixer des objectifs et faire de son mieux pour les atteindre.",
          "Prévenir en cas d'empêchement.",
          "Respecter son mentor et l'association.",
        ],
      },
      {
        heading: "Le mentor s'engage à",
        list: [
          "Être présent, ponctuel et fiable.",
          "Adopter une posture bienveillante et non directive.",
          "Respecter la confidentialité et la protection du jeune.",
          "Participer aux temps d'intervision proposés.",
        ],
      },
      {
        heading: "Durée et bilan",
        paragraphs: [
          "L'engagement court généralement sur une année, avec des points d'étape et un bilan final.",
        ],
      },
    ],
  },
  ethique: {
    slug: "ethique",
    title: "Charte éthique & protection des jeunes",
    updated: "2026-01-01",
    intro:
      "La protection des mineurs et l'éthique sont au cœur de notre démarche. Cette charte est complétée, pour les mineurs, par une autorisation parentale.",
    sections: [
      {
        heading: "Protection des mineurs",
        list: [
          "Aucune rencontre individuelle non encadrée dans un lieu privé.",
          "Privilégier des lieux publics ou les locaux de l'association.",
          "Transparence vis-à-vis des parents ou représentants légaux.",
          "Signalement immédiat de toute situation préoccupante.",
        ],
      },
      {
        heading: "Posture éthique du mentor",
        paragraphs: [
          "Le mentor agit dans l'intérêt exclusif du jeune, sans recherche de bénéfice personnel, et respecte ses opinions, sa culture et son rythme.",
        ],
      },
      {
        heading: "Autorisation parentale (mineurs)",
        paragraphs: [
          "Pour les mentorés mineurs, une autorisation parentale et un consentement RGPD signés par le représentant légal sont obligatoires. Le document est disponible dans nos documents téléchargeables.",
        ],
      },
      {
        heading: "Référent protection",
        paragraphs: [
          "Un référent est désigné au sein de l'association pour recevoir et traiter tout signalement en lien avec la protection des jeunes.",
        ],
      },
    ],
  },
};

export const confidentialite: LegalDoc = {
  slug: "confidentialite",
  title: "Politique de confidentialité & RGPD",
  updated: "2026-01-01",
  intro:
    "Nous accordons une grande importance à la protection de vos données personnelles, conformément au RGPD et à la réglementation applicable en Polynésie française.",
  sections: [
    {
      heading: "Responsable du traitement",
      paragraphs: [
        "L'association Taure'a Maōhi Transformers est responsable du traitement des données collectées via ce site.",
      ],
    },
    {
      heading: "Données collectées",
      list: [
        "Données d'identité et de contact (nom, e-mail, téléphone).",
        "Données relatives au profil (mentoré ou mentor) et au parcours.",
        "Pour les mineurs : données du représentant légal et consentement parental.",
        "Données de paiement traitées par un prestataire sécurisé (mentors).",
      ],
    },
    {
      heading: "Finalités",
      list: [
        "Gérer les adhésions, comptes et l'appariement mentor / mentoré.",
        "Communiquer (e-mails, newsletter, notifications).",
        "Assurer la sécurité et le bon fonctionnement des espaces privés.",
      ],
    },
    {
      heading: "Base légale",
      paragraphs: [
        "Les traitements reposent sur le consentement, l'exécution de la relation d'adhésion et l'intérêt légitime de l'association. Pour les mineurs, le consentement parental est requis.",
      ],
    },
    {
      heading: "Durée de conservation",
      paragraphs: [
        "Les données sont conservées pour la durée de l'adhésion puis archivées ou supprimées selon les obligations légales.",
      ],
    },
    {
      heading: "Vos droits",
      list: [
        "Droit d'accès, de rectification et d'effacement.",
        "Droit à la limitation et à l'opposition.",
        "Droit à la portabilité de vos données.",
        "Droit de retirer votre consentement à tout moment.",
      ],
    },
    {
      heading: "Exercer vos droits",
      paragraphs: [
        "Pour toute demande relative à vos données, contactez-nous à contact@taurea-maohi.pf.",
      ],
    },
    {
      heading: "Cookies",
      paragraphs: [
        "Le site utilise des cookies strictement nécessaires à son fonctionnement et, le cas échéant, des cookies de mesure d'audience soumis à votre consentement.",
      ],
    },
  ],
};

export const mentionsLegales: LegalDoc = {
  slug: "mentions-legales",
  title: "Mentions légales",
  updated: "2026-01-01",
  intro: "Informations légales relatives au site et à son éditeur.",
  sections: [
    {
      heading: "Éditeur",
      paragraphs: [
        "Association Taure'a Maōhi Transformers — association à but non lucratif. Siège : Papeete, Tahiti, Polynésie française. Contact : contact@taurea-maohi.pf.",
      ],
    },
    {
      heading: "Directeur de la publication",
      paragraphs: ["Le ou la président·e de l'association."],
    },
    {
      heading: "Hébergement",
      paragraphs: [
        "Site hébergé par un prestataire d'hébergement web (à compléter avec les coordonnées de l'hébergeur).",
      ],
    },
    {
      heading: "Propriété intellectuelle",
      paragraphs: [
        "L'ensemble des contenus (textes, visuels, logo) est protégé. Toute reproduction sans autorisation est interdite.",
      ],
    },
    {
      heading: "Responsabilité",
      paragraphs: [
        "L'association s'efforce d'assurer l'exactitude des informations publiées mais ne saurait être tenue responsable d'éventuelles erreurs ou indisponibilités.",
      ],
    },
  ],
};
