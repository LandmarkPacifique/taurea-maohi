import Link from "next/link";
import { DashTitle, Panel } from "@/components/DashboardShell";
import Icon from "@/components/Icon";

const mentores = [
  { name: "Hina T.", info: "Lycée · Parcoursup", since: "Sept. 2025", pct: 70, next: "12 juin" },
  { name: "Manoa P.", info: "BTS Commerce · stage", since: "Janv. 2026", pct: 40, next: "15 juin" },
];

export default function MentoresPage() {
  return (
    <>
      <DashTitle title="Mes mentorés" subtitle="Suivez la progression de chaque jeune que vous accompagnez." />
      <div className="grid gap-5 md:grid-cols-2">
        {mentores.map((m) => (
          <Panel key={m.name} title={m.name}>
            <p className="text-sm text-ink-soft">{m.info}</p>
            <div className="mt-4 space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-ink-soft">Progression globale</span>
                <span className="font-semibold text-navy">{m.pct}%</span>
              </div>
              <div className="h-2 rounded-full bg-cream-200">
                <div className="h-full rounded-full bg-gold" style={{ width: `${m.pct}%` }} />
              </div>
            </div>
            <dl className="mt-4 flex gap-6 text-sm">
              <div>
                <dt className="text-ink-soft">Suivi depuis</dt>
                <dd className="font-semibold text-navy">{m.since}</dd>
              </div>
              <div>
                <dt className="text-ink-soft">Prochaine séance</dt>
                <dd className="font-semibold text-navy">{m.next}</dd>
              </div>
            </dl>
            <div className="mt-5 flex gap-2">
              <Link
                href="/espace-mentor/messagerie"
                className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-sm font-semibold text-cream hover:bg-navy-700"
              >
                <Icon name="message" className="h-4 w-4" /> Message
              </Link>
              <button className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-navy px-4 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-cream">
                <Icon name="fileText" className="h-4 w-4" /> Fiche de suivi
              </button>
            </div>
          </Panel>
        ))}
      </div>
    </>
  );
}
