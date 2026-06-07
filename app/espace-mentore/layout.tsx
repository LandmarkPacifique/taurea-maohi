import DashboardShell from "@/components/DashboardShell";
import { espaceMentoreNav } from "@/lib/site";

export default function MentoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardShell
      nav={espaceMentoreNav}
      role="Mentoré"
      userName="Hina Teriʻi"
      accent="gold"
    >
      {children}
    </DashboardShell>
  );
}
