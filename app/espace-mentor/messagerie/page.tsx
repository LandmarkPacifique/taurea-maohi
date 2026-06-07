import { DashTitle } from "@/components/DashboardShell";
import Messagerie from "@/components/Messagerie";

export default function MentorMessageriePage() {
  return (
    <>
      <DashTitle title="Messagerie" subtitle="Échangez avec vos mentorés et l'équipe." />
      <Messagerie
        peer="Hina T. (mentorée)"
        conversations={[
          { name: "Hina T.", last: "Merci pour les conseils !", time: "10:25", active: true, unread: 1 },
          { name: "Manoa P.", last: "Je vous envoie mon CV.", time: "Hier" },
          { name: "Équipe Taure'a", last: "Intervision le 18 juin.", time: "Lun." },
        ]}
        thread={[
          { from: "me", text: "Bonjour Hina ! Comment avance ton dossier ?", time: "10:20" },
          { from: "them", text: "Bonjour Teva, j'ai bien avancé, il me reste la lettre.", time: "10:22" },
          { from: "me", text: "Parfait, on la relit ensemble jeudi 16h ?", time: "10:24" },
          { from: "them", text: "Merci pour les conseils !", time: "10:25" },
        ]}
      />
    </>
  );
}
