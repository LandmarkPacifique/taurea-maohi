import Link from "next/link";
import { StatCard, Panel, DashTitle } from "@/components/DashboardShell";
import Icon from "@/components/Icon";

export default function MentorDashboard() {
  return (
    <>
      <DashTitle
        title="Bonjour Teva 👋"
        subtitle="Suivez vos mentorés et accédez à vos outils d'accompagnement."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon="users" label="Mentorés actifs" value="2" sub="dont 1 nouveau" />
        <StatCard icon="calendar" label="Prochaine séance" value="12 juin" sub="avec Hina" />
        <StatCard icon="message" label="Messages" value="3" sub="à traiter" />
        <StatCard icon="book" label="Ressources mentor" value="24" sub="guides & webinaires" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Panel
            title="Mes mentorés"
            action={
              <Link href="/espace-mentor/mentores" className="text-sm font-semibold text-ocean-700 hover:text-ocean-600">
                Tout voir
              </Link>
            }
          >
            <ul className="divide-y divide-cream-200">
              {[
                ["Hina T.", "Lycée · Parcoursup", 70],
                ["Manoa P.", "BTS · recherche de stage", 40],
              ].map(([name, info, pct]) => (
                <li key={name as string} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-sm font-semibold text-gold">
                    {(name as string).split(" ").map((n) => n[0]).join("")}
                  </span>
                  <div className="flex-1">
                    <p className="font-semibold text-navy">{name}</p>
                    <p className="text-sm text-ink-soft">{info}</p>
                  </div>
                  <div className="hidden w-32 sm:block">
                    <div className="h-2 rounded-full bg-cream-200">
                      <div className="h-full rounded-full bg-gold" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                  <Link
                    href="/espace-mentor/messagerie"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy-50 text-navy hover:bg-navy-100"
                    aria-label="Message"
                  >
                    <Icon name="message" className="h-4 w-4" />
                  </Link>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Outils d'accompagnement">
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ["Trame de première séance", "compass"],
                ["Fixer des objectifs SMART", "target"],
                ["Grille de suivi", "chart"],
                ["Guide d'écoute active", "heart"],
              ].map(([t, icon]) => (
                <Link
                  key={t}
                  href="/espace-mentor/outils"
                  className="flex items-center gap-3 rounded-xl border border-cream-300 p-3 text-sm font-semibold text-navy transition-colors hover:bg-cream-100"
                >
                  <Icon name={icon as "compass"} className="h-5 w-5 text-gold-600" />
                  {t}
                </Link>
              ))}
            </div>
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel title="Agenda">
            <ul className="space-y-3">
              {[
                ["12 juin", "Séance avec Hina"],
                ["18 juin", "Intervision mentors"],
                ["20 juin", "Soirée rencontre"],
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
                <Icon name="message" className="mt-0.5 h-4 w-4 shrink-0 text-ocean" />
                Hina vous a envoyé un message.
              </li>
              <li className="flex gap-2 text-ink-soft">
                <Icon name="bell" className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                Nouveau webinaire mentor disponible.
              </li>
            </ul>
          </Panel>
        </div>
      </div>
    </>
  );
}
