import { DashTitle, Panel } from "@/components/DashboardShell";
import { Badge } from "@/components/ui";

const rows = [
  { name: "Manoa P.", role: "Mentoré", date: "04/06/2026", statut: "En attente", info: "Mineur · autorisation OK" },
  { name: "Teiki R.", role: "Mentor", date: "03/06/2026", statut: "Paiement reçu", info: "Cotisation réglée" },
  { name: "Vai L.", role: "Mentoré", date: "02/06/2026", statut: "En attente", info: "Majeur" },
  { name: "Poema H.", role: "Mentor", date: "01/06/2026", statut: "Validé", info: "Espace activé" },
];

export default function AdminInscriptionsPage() {
  return (
    <>
      <DashTitle
        title="Gestion des inscriptions"
        subtitle="Validez les nouveaux mentorés et mentors. La validation déclenche l'e-mail automatique."
      />
      <Panel title="Demandes récentes">
        <div className="-mx-6 overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-cream-300 text-left text-xs uppercase tracking-wide text-ink-soft">
                <th className="px-6 py-3 font-semibold">Nom</th>
                <th className="px-3 py-3 font-semibold">Profil</th>
                <th className="px-3 py-3 font-semibold">Date</th>
                <th className="px-3 py-3 font-semibold">Détail</th>
                <th className="px-3 py-3 font-semibold">Statut</th>
                <th className="px-6 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-200">
              {rows.map((r) => (
                <tr key={r.name}>
                  <td className="px-6 py-3 font-semibold text-navy">{r.name}</td>
                  <td className="px-3 py-3">
                    <Badge tone={r.role === "Mentor" ? "navy" : "gold"}>{r.role}</Badge>
                  </td>
                  <td className="px-3 py-3 text-ink-soft">{r.date}</td>
                  <td className="px-3 py-3 text-ink-soft">{r.info}</td>
                  <td className="px-3 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        r.statut === "Validé"
                          ? "bg-gold-50 text-gold-700"
                          : r.statut === "Paiement reçu"
                            ? "bg-ocean-50 text-ocean-700"
                            : "bg-cream-200 text-ink-soft"
                      }`}
                    >
                      {r.statut}
                    </span>
                  </td>
                  <td className="px-6 py-3">
                    <div className="flex justify-end gap-2">
                      <button className="cursor-pointer rounded-full bg-gold px-3 py-1.5 text-xs font-semibold text-navy-800 hover:bg-gold-300">
                        Valider
                      </button>
                      <button className="cursor-pointer rounded-full border border-cream-300 px-3 py-1.5 text-xs font-semibold text-ink-soft hover:bg-cream-100">
                        Refuser
                      </button>
                    </div>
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
