import { DashTitle } from "@/components/DashboardShell";
import Icon, { type IconName } from "@/components/Icon";

const cats: { titre: string; icon: IconName; items: string[] }[] = [
  {
    titre: "Guides du mentor",
    icon: "book",
    items: ["La posture du mentor", "Cadre éthique & confidentialité", "Accompagner sans faire à la place"],
  },
  {
    titre: "Webinaires",
    icon: "sparkles",
    items: ["Adolescence & motivation (replay)", "Orientation : panorama des filières", "Repérer le décrochage"],
  },
  {
    titre: "Bonnes pratiques",
    icon: "star",
    items: ["Retours d'expérience de mentors", "Gérer la distance / la visio", "Co-construire des objectifs"],
  },
];

export default function MentorRessourcesPage() {
  return (
    <>
      <DashTitle
        title="Ressources mentors"
        subtitle="Guides, webinaires et bonnes pratiques pour un accompagnement de qualité."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {cats.map((c) => (
          <section key={c.titre} className="rounded-2xl border border-cream-300 bg-white p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold">
              <Icon name={c.icon} className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-lg font-semibold text-navy">{c.titre}</h2>
            <ul className="mt-4 space-y-2">
              {c.items.map((it) => (
                <li key={it}>
                  <button className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-2 py-2 text-left text-sm text-ink-soft transition-colors hover:bg-cream-100 hover:text-navy">
                    {it}
                    <Icon name="arrowRight" className="h-4 w-4 shrink-0 text-gold-600" />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
