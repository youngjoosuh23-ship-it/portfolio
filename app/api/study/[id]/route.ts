import { updateStudyNote, deleteStudyNote } from "@/lib/study";
import { missingText, readText, respond } from "@/lib/api";

type Params = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Params) {
  const { id } = await params;
  const text = await readText(request);
  if (!text) return missingText();
  return respond(() => updateStudyNote(id, text));
}

export async function DELETE(_request: Request, { params }: Params) {
  const { id } = await params;
  return respond(() => deleteStudyNote(id));
}
