import { DashTitle } from "@/components/DashboardShell";
import Messagerie from "@/components/Messagerie";

export default function MentoreMessageriePage() {
  return (
    <>
      <DashTitle title="Messagerie" subtitle="Échangez avec votre mentor et l'équipe." />
      <Messagerie
        peer="Teva M. (mentor)"
        conversations={[
          { name: "Teva M.", last: "On se cale pour jeudi ?", time: "10:24", active: true, unread: 2 },
          { name: "Équipe Taure'a", last: "Bienvenue dans le programme !", time: "Hier" },
        ]}
        thread={[
          { from: "them", text: "Bonjour Hina ! Comment avance ton dossier ?", time: "10:20" },
          { from: "me", text: "Bonjour Teva, j'ai bien avancé, il me reste la lettre.", time: "10:22" },
          { from: "them", text: "Super. On se cale pour jeudi 16h en visio ?", time: "10:24" },
        ]}
      />
    </>
  );
}
