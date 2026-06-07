import { StatCard, DashTitle, Panel } from "@/components/DashboardShell";

const paiements = [
  { name: "Teiki R.", montant: "5 000 XPF", date: "03/06/2026", moyen: "Carte", statut: "Réglé" },
  { name: "Poema H.", montant: "5 000 XPF", date: "01/06/2026", moyen: "Carte", statut: "Réglé" },
  { name: "Heimana R.", montant: "5 000 XPF", date: "28/05/2026", moyen: "Virement", statut: "Réglé" },
  { name: "Tamatoa V.", montant: "5 000 XPF", date: "—", moyen: "—", statut: "En attente" },
];

export default function AdminPaiementsPage() {
  return (
    <>
      <DashTitle
        title="Paiements & cotisations"
        subtitle="Suivez les cotisations des mentors réglées en ligne."
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatCard icon="chart" label="Encaissé (année)" value="290 000 XPF" sub="58 cotisations" />
        <StatCard icon="clock" label="En attente" value="3" sub="à relancer" />
        <StatCard icon="users" label="Mentors à jour" value="58 / 61" />
      </div>
      <Panel title="Transactions récentes">
        <div className="-mx-6 overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-cream-300 text-left text-xs uppercase tracking-wide text-ink-soft">
                <th className="px-6 py-3 font-semibold">Mentor</th>
                <th className="px-3 py-3 font-semibold">Montant</th>
                <th className="px-3 py-3 font-semibold">Date</th>
                <th className="px-3 py-3 font-semibold">Moyen</th>
                <th className="px-6 py-3 font-semibold">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-200">
              {paiements.map((p) => (
                <tr key={p.name}>
                  <td className="px-6 py-3 font-semibold text-navy">{p.name}</td>
                  <td className="px-3 py-3 text-ink-soft">{p.montant}</td>
                  <td className="px-3 py-3 text-ink-soft">{p.date}</td>
                  <td className="px-3 py-3 text-ink-soft">{p.moyen}</td>
                  <td className="px-6 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        p.statut === "Réglé"
                          ? "bg-gold-50 text-gold-700"
                          : "bg-cream-200 text-ink-soft"
                      }`}
                    >
                      {p.statut}
                    </span>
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
