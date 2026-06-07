import { DashTitle } from "@/components/DashboardShell";
import Icon, { type IconName } from "@/components/Icon";

const outils: { titre: string; desc: string; icon: IconName }[] = [
  { titre: "Trame de première séance", desc: "Briser la glace, poser le cadre et les objectifs.", icon: "compass" },
  { titre: "Objectifs SMART", desc: "Aider le jeune à formuler des objectifs clairs.", icon: "target" },
  { titre: "Grille de suivi", desc: "Suivre les progrès séance après séance.", icon: "chart" },
  { titre: "Écoute active", desc: "Techniques de questionnement et de reformulation.", icon: "heart" },
  { titre: "Gérer un blocage", desc: "Réagir face au découragement ou à l'absentéisme.", icon: "shield" },
  { titre: "Préparer un bilan", desc: "Structurer le point d'étape et le bilan final.", icon: "fileText" },
];

export default function OutilsPage() {
  return (
    <>
      <DashTitle
        title="Outils d'accompagnement"
        subtitle="Des supports concrets pour structurer vos séances de mentorat."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {outils.map((o) => (
          <button
            key={o.titre}
            className="group cursor-pointer rounded-2xl border border-cream-300 bg-white p-6 text-left transition-colors hover:border-gold-200"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold">
              <Icon name={o.icon} className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-lg font-semibold text-navy">{o.titre}</h2>
            <p className="mt-1 text-sm text-ink-soft">{o.desc}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-navy group-hover:text-gold-600">
              Ouvrir <Icon name="arrowRight" className="h-4 w-4" />
            </span>
          </button>
        ))}
      </div>
    </>
  );
}
