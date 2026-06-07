import DashboardShell from "@/components/DashboardShell";
import { espaceMentorNav } from "@/lib/site";

export default function MentorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardShell
      nav={espaceMentorNav}
      role="Mentor"
      userName="Teva Mara"
      accent="navy"
    >
      {children}
    </DashboardShell>
  );
}
