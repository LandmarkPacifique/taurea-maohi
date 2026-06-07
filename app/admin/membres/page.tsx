import { DashTitle, Panel } from "@/components/DashboardShell";
import { Badge } from "@/components/ui";
import Icon from "@/components/Icon";

const membres = [
  { name: "Hina T.", role: "Mentoré", email: "hina@exemple.pf", statut: "Actif" },
  { name: "Teva M.", role: "Mentor", email: "teva@exemple.pf", statut: "Actif" },
  { name: "Manoa P.", role: "Mentoré", email: "manoa@exemple.pf", statut: "Actif" },
  { name: "Poema H.", role: "Mentor", email: "poema@exemple.pf", statut: "Actif" },
  { name: "Vai L.", role: "Mentoré", email: "vai@exemple.pf", statut: "Suspendu" },
];

export default function AdminMembresPage() {
  return (
    <>
      <DashTitle title="Membres" subtitle="Annuaire des mentorés et mentors de l'association." />
      <Panel
        title="Liste des membres"
        action={
          <div className="flex items-center gap-2 rounded-full border border-cream-300 bg-white px-3 py-1.5">
            <Icon name="search" className="h-4 w-4 text-ink-soft" />
            <input placeholder="Rechercher…" className="w-32 bg-transparent text-sm outline-none" />
          </div>
        }
      >
        <div className="-mx-6 overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-cream-300 text-left text-xs uppercase tracking-wide text-ink-soft">
                <th className="px-6 py-3 font-semibold">Nom</th>
                <th className="px-3 py-3 font-semibold">Profil</th>
                <th className="px-3 py-3 font-semibold">E-mail</th>
                <th className="px-3 py-3 font-semibold">Statut</th>
                <th className="px-6 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-200">
              {membres.map((m) => (
                <tr key={m.email}>
                  <td className="px-6 py-3 font-semibold text-navy">{m.name}</td>
                  <td className="px-3 py-3">
                    <Badge tone={m.role === "Mentor" ? "navy" : "gold"}>{m.role}</Badge>
                  </td>
                  <td className="px-3 py-3 text-ink-soft">{m.email}</td>
                  <td className="px-3 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        m.statut === "Actif"
                          ? "bg-ocean-50 text-ocean-700"
                          : "bg-cream-200 text-ink-soft"
                      }`}
                    >
                      {m.statut}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-right">
                    <button className="cursor-pointer rounded-full border border-cream-300 px-3 py-1.5 text-xs font-semibold text-navy hover:bg-cream-100">
                      Gérer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}
