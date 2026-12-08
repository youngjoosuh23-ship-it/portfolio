import { addStudyNote } from "@/lib/study";
import { missingText, readText, respond } from "@/lib/api";

export async function POST(request: Request) {
  const text = await readText(request);
  if (!text) return missingText();
  return respond(() => addStudyNote(text));
}
