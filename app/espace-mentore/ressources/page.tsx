import { DashTitle } from "@/components/DashboardShell";
import Icon, { type IconName } from "@/components/Icon";

const cats: { titre: string; icon: IconName; items: string[] }[] = [
  {
    titre: "CV & candidatures",
    icon: "fileText",
    items: ["Modèle de CV commenté", "Lettre de motivation : la trame", "Préparer un entretien (vidéo)"],
  },
  {
    titre: "Fiches métiers",
    icon: "compass",
    items: ["Les filières du numérique", "Métiers de la mer", "Santé & social"],
  },
  {
    titre: "Vidéos & supports",
    icon: "sparkles",
    items: ["Prendre la parole en public", "Organiser son temps de révisions", "Témoignages d'anciens mentorés"],
  },
];

export default function MentoreRessourcesPage() {
  return (
    <>
      <DashTitle
        title="Ressources jeunes"
        subtitle="CV, fiches métiers, supports et vidéos pour avancer dans votre projet."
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
                    <Icon name="download" className="h-4 w-4 shrink-0 text-gold-600" />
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
