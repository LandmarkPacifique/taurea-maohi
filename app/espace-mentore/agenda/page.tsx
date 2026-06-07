import { DashTitle, Panel } from "@/components/DashboardShell";
import Icon from "@/components/Icon";
import { Button } from "@/components/ui";

const rdv = [
  { date: "12 juin", time: "16h00", titre: "Séance mentorat avec Teva", lieu: "Visio" },
  { date: "20 juin", time: "18h00", titre: "Soirée rencontre mentors/mentorés", lieu: "Maison de la culture" },
  { date: "5 juil.", time: "09h00", titre: "Atelier orientation & Parcoursup", lieu: "En ligne" },
];

export default function AgendaPage() {
  return (
    <>
      <DashTitle title="Agenda" subtitle="Vos rendez-vous, séances et événements à venir." />
      <div className="mb-6">
        <Button icon="plus">Proposer un créneau</Button>
      </div>
      <Panel title="À venir">
        <ul className="divide-y divide-cream-200">
          {rdv.map((r) => (
            <li key={r.titre} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
              <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-navy text-cream">
                <span className="text-xs uppercase">{r.date.split(" ")[1]}</span>
                <span className="font-display text-lg font-semibold leading-none">
                  {r.date.split(" ")[0]}
                </span>
              </div>
              <div className="flex-1">
                <p className="font-semibold text-navy">{r.titre}</p>
                <p className="mt-0.5 flex flex-wrap gap-x-4 text-sm text-ink-soft">
                  <span className="flex items-center gap-1">
                    <Icon name="clock" className="h-4 w-4" /> {r.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <Icon name="mapPin" className="h-4 w-4" /> {r.lieu}
                  </span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Panel>
    </>
  );
}
