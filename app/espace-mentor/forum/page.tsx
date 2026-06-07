import { DashTitle } from "@/components/DashboardShell";
import Forum from "@/components/Forum";

export default function MentorForumPage() {
  return (
    <>
      <DashTitle
        title="Forum & intervision"
        subtitle="Espace d'échange entre mentors : partage de pratiques et entraide."
      />
      <Forum
        categories={["Tous", "Intervision", "Méthodes", "Cas pratiques", "Vie de l'asso"]}
        topics={[
          { title: "Comment relancer un mentoré peu disponible ?", author: "Teva", category: "Cas pratiques", replies: 9, last: "1 h" },
          { title: "Partage : ma trame de première séance", author: "Poema", category: "Méthodes", replies: 14, last: "4 h" },
          { title: "Prochaine intervision : ordre du jour", author: "Équipe", category: "Intervision", replies: 3, last: "1 j" },
          { title: "Ressources sur l'orientation post-bac", author: "Heimana", category: "Méthodes", replies: 6, last: "2 j" },
        ]}
      />
    </>
  );
}
