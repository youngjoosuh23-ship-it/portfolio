import { getAllStudyNotes } from "@/lib/study";
import PageHeader from "@/components/ui/PageHeader";
import PageMain from "@/components/ui/PageMain";
import StudyBoard from "./StudyBoard";

export default function StudyPage() {
  const notes = getAllStudyNotes();

  return (
    <PageMain width="3xl">
      <PageHeader title="Study" tagline="공부한 걸 바로 쓰고, 필요하면 바로 고친다." />
      <StudyBoard notes={notes} editable={process.env.NODE_ENV !== "production"} />
    </PageMain>
  );
}
