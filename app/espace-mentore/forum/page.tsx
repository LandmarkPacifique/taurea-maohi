import { DashTitle } from "@/components/DashboardShell";
import Forum from "@/components/Forum";

export default function MentoreForumPage() {
  return (
    <>
      <DashTitle title="Forum des jeunes" subtitle="Échangez entre mentorés, posez vos questions, partagez vos réussites." />
      <Forum
        categories={["Tous", "Orientation", "Études", "Stages & emploi", "Vie étudiante"]}
        topics={[
          { title: "Comment bien choisir ses vœux Parcoursup ?", author: "Manoa", category: "Orientation", replies: 12, last: "2 h" },
          { title: "Astuces pour réviser efficacement", author: "Hina", category: "Études", replies: 8, last: "5 h" },
          { title: "Recherche de stage en informatique", author: "Teiki", category: "Stages & emploi", replies: 5, last: "1 j" },
          { title: "Partir étudier en métropole : vos retours", author: "Vai", category: "Vie étudiante", replies: 20, last: "2 j" },
        ]}
      />
    </>
  );
}
