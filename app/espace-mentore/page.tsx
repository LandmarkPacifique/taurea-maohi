import Link from "next/link";
import { StatCard, Panel, DashTitle } from "@/components/DashboardShell";
import Icon from "@/components/Icon";

export default function MentoreDashboard() {
  return (
    <>
      <DashTitle
        title="Bonjour Hina 👋"
        subtitle="Voici un aperçu de votre parcours de mentorat."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon="target" label="Objectifs en cours" value="3" sub="1 atteint ce mois" />
        <StatCard icon="calendar" label="Prochaine séance" value="12 juin" sub="avec Teva (mentor)" />
        <StatCard icon="book" label="Ressources" value="18" sub="dont 4 nouvelles" />
        <StatCard icon="message" label="Messages" value="2" sub="non lus" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Panel
            title="Mes objectifs"
            action={
              <Link href="/espace-mentore/objectifs" className="text-sm font-semibold text-ocean-700 hover:text-ocean-600">
                Tout voir
              </Link>
            }
          >
            <ul className="space-y-4">
              {[
                ["Finaliser mon dossier Parcoursup", 70],
                ["Préparer un CV", 100],
                ["Visiter un campus", 30],
              ].map(([label, pct]) => (
                <li key={label as string}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-navy">{label}</span>
                    <span className="text-ink-soft">{pct}%</span>
                  </div>
                  <div className="mt-1.5 h-2 rounded-full bg-cream-200">
                    <div
                      className="h-full rounded-full bg-gold"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Mon mentor">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-navy font-display text-lg font-semibold text-gold">
                T
              </div>
              <div className="flex-1">
                <p className="font-semibold text-navy">Teva M.</p>
                <p className="text-sm text-ink-soft">Ingénieur · mentor depuis 2023</p>
              </div>
              <Link
                href="/espace-mentore/messagerie"
                className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-sm font-semibold text-cream hover:bg-navy-700"
              >
                <Icon name="message" className="h-4 w-4" /> Message
              </Link>
            </div>
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel title="Agenda">
            <ul className="space-y-3">
              {[
                ["12 juin", "Séance mentorat"],
                ["20 juin", "Soirée rencontre"],
                ["5 juil.", "Atelier Parcoursup"],
              ].map(([d, t]) => (
                <li key={t} className="flex gap-3">
                  <span className="w-16 shrink-0 text-sm font-semibold text-gold-600">{d}</span>
                  <span className="text-sm text-ink-soft">{t}</span>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Notifications">
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2 text-ink-soft">
                <Icon name="bell" className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                Nouvelle ressource ajoutée : « Fiche métier numérique ».
              </li>
              <li className="flex gap-2 text-ink-soft">
                <Icon name="message" className="mt-0.5 h-4 w-4 shrink-0 text-ocean" />
                Teva a répondu à votre message.
              </li>
            </ul>
          </Panel>
        </div>
      </div>
    </>
  );
}
