import { DashTitle, Panel } from "@/components/DashboardShell";
import Icon from "@/components/Icon";
import { Badge } from "@/components/ui";

const templates = [
  {
    nom: "Bienvenue mentoré — création de compte",
    declencheur: "À la création du compte jeune mentoré",
    actif: true,
  },
  {
    nom: "Compte mentoré validé — activation",
    declencheur: "À la validation par l'équipe",
    actif: true,
  },
  {
    nom: "Confirmation d'adhésion mentor",
    declencheur: "Au paiement de la cotisation en ligne",
    actif: true,
  },
  {
    nom: "Reçu de cotisation",
    declencheur: "Après encaissement du paiement",
    actif: true,
  },
  {
    nom: "Réinitialisation du mot de passe",
    declencheur: "À la demande de l'utilisateur",
    actif: true,
  },
  {
    nom: "Rappel de séance",
    declencheur: "24 h avant un rendez-vous planifié",
    actif: false,
  },
];

export default function AdminEmailsPage() {
  return (
    <>
      <DashTitle
        title="E-mails automatiques"
        subtitle="Configurez les messages envoyés automatiquement aux membres."
      />

      <div className="mb-6 flex items-start gap-3 rounded-2xl border border-ocean-100 bg-ocean-50 p-5">
        <Icon name="mail" className="mt-0.5 h-6 w-6 shrink-0 text-ocean-700" />
        <p className="text-sm text-ocean-700">
          Deux automatisations clés sont actives : un e-mail est envoyé{" "}
          <strong>dès la création du compte d&apos;un mentoré</strong> et{" "}
          <strong>dès l&apos;adhésion d&apos;un mentor après paiement</strong> de
          sa cotisation en ligne.
        </p>
      </div>

      <Panel title="Modèles d'e-mails">
        <ul className="divide-y divide-cream-200">
          {templates.map((t) => (
            <li key={t.nom} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy">
                <Icon name="mail" className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-navy">{t.nom}</p>
                <p className="text-xs text-ink-soft">Déclencheur : {t.declencheur}</p>
              </div>
              {t.actif ? (
                <Badge tone="gold">Actif</Badge>
              ) : (
                <Badge tone="cream">Inactif</Badge>
              )}
              <button className="cursor-pointer rounded-full border border-cream-300 px-3 py-1.5 text-xs font-semibold text-navy hover:bg-cream-100">
                Modifier
              </button>
            </li>
          ))}
        </ul>
      </Panel>
    </>
  );
}
