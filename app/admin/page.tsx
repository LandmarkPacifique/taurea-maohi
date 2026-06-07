import Link from "next/link";
import { StatCard, Panel, DashTitle } from "@/components/DashboardShell";
import Icon from "@/components/Icon";

export default function AdminDashboard() {
  return (
    <>
      <DashTitle
        title="Vue d'ensemble"
        subtitle="Pilotez les inscriptions, les paiements et le contenu de l'association."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon="users" label="Membres actifs" value="182" sub="+12 ce mois" />
        <StatCard icon="clock" label="À valider" value="7" sub="inscriptions en attente" />
        <StatCard icon="chart" label="Cotisations" value="58" sub="mentors à jour" />
        <StatCard icon="graduation" label="Binômes actifs" value="64" sub="mentor / mentoré" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Panel
            title="Demandes en attente de validation"
            action={
              <Link href="/admin/inscriptions" className="text-sm font-semibold text-ocean-700 hover:text-ocean-600">
                Tout voir
              </Link>
            }
          >
            <ul className="divide-y divide-cream-200">
              {[
                ["Manoa P.", "Mentoré", "Mineur · autorisation fournie"],
                ["Teiki R.", "Mentor", "Cotisation payée"],
                ["Vai L.", "Mentoré", "Majeur"],
              ].map(([name, role, info]) => (
                <li key={name as string} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-xs font-semibold text-gold">
                    {(name as string).split(" ").map((n) => n[0]).join("")}
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-navy">{name}</p>
                    <p className="text-xs text-ink-soft">
                      <span className="font-semibold">{role}</span> · {info}
                    </p>
                  </div>
                  <button className="cursor-pointer rounded-full bg-gold px-3 py-1.5 text-xs font-semibold text-navy-800 hover:bg-gold-300">
                    Valider
                  </button>
                  <button className="cursor-pointer rounded-full border border-cream-300 px-3 py-1.5 text-xs font-semibold text-ink-soft hover:bg-cream-100">
                    Refuser
                  </button>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Activité des e-mails automatiques">
            <ul className="space-y-3 text-sm">
              {[
                ["mail", "Compte mentoré validé → e-mail d'activation envoyé à Hina T."],
                ["mail", "Adhésion mentor payée → confirmation envoyée à Teiki R."],
                ["mail", "Newsletter de juin programmée (182 destinataires)."],
              ].map(([icon, text]) => (
                <li key={text} className="flex gap-2 text-ink-soft">
                  <Icon name={icon as "mail"} className="mt-0.5 h-4 w-4 shrink-0 text-ocean" />
                  {text}
                </li>
              ))}
            </ul>
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel title="Accès rapides">
            <div className="space-y-2">
              {[
                ["Gérer les inscriptions", "/admin/inscriptions", "users"],
                ["Suivi des paiements", "/admin/paiements", "chart"],
                ["Éditer le contenu", "/admin/contenu", "fileText"],
                ["E-mails automatiques", "/admin/emails", "mail"],
              ].map(([label, href, icon]) => (
                <Link
                  key={href}
                  href={href}
                  className="flex items-center gap-3 rounded-xl border border-cream-300 p-3 text-sm font-semibold text-navy transition-colors hover:bg-cream-100"
                >
                  <Icon name={icon as "users"} className="h-5 w-5 text-gold-600" />
                  {label}
                </Link>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </>
  );
}
