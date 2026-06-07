import { DashTitle, Panel } from "@/components/DashboardShell";
import { Button } from "@/components/ui";
import Icon from "@/components/Icon";

const objectifs = [
  { titre: "Finaliser mon dossier Parcoursup", echeance: "30 juin", pct: 70, statut: "En cours" },
  { titre: "Préparer un CV", echeance: "Terminé", pct: 100, statut: "Atteint" },
  { titre: "Visiter un campus universitaire", echeance: "Septembre", pct: 30, statut: "En cours" },
  { titre: "Faire un stage d'observation", echeance: "À planifier", pct: 0, statut: "À venir" },
];

export default function ObjectifsPage() {
  return (
    <>
      <DashTitle
        title="Objectifs & suivi"
        subtitle="Définissez vos objectifs avec votre mentor et suivez votre progression."
      />
      <div className="mb-6">
        <Button icon="plus">Ajouter un objectif</Button>
      </div>
      <div className="grid gap-4">
        {objectifs.map((o) => (
          <Panel key={o.titre} title={o.titre}>
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex-1">
                <div className="h-2.5 rounded-full bg-cream-200">
                  <div
                    className="h-full rounded-full bg-gold"
                    style={{ width: `${o.pct}%` }}
                  />
                </div>
              </div>
              <span className="text-sm font-semibold text-navy">{o.pct}%</span>
              <span className="flex items-center gap-1.5 text-sm text-ink-soft">
                <Icon name="calendar" className="h-4 w-4" /> {o.echeance}
              </span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  o.statut === "Atteint"
                    ? "bg-gold-50 text-gold-700"
                    : o.statut === "En cours"
                      ? "bg-ocean-50 text-ocean-700"
                      : "bg-cream-200 text-ink-soft"
                }`}
              >
                {o.statut}
              </span>
            </div>
          </Panel>
        ))}
      </div>
    </>
  );
}
