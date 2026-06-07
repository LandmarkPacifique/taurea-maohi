import DashboardShell from "@/components/DashboardShell";
import { adminNav } from "@/lib/site";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardShell
      nav={adminNav}
      role="Administration"
      userName="Vaiana Teave"
      accent="ocean"
    >
      {children}
    </DashboardShell>
  );
}
