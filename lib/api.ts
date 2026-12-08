import { NextResponse } from "next/server";

// Reads the non-empty `text` field of a JSON body, trimmed; null if missing.
export async function readText(request: Request): Promise<string | null> {
  const { text } = await request.json();
  return typeof text === "string" && text.trim() ? text.trim() : null;
}

export const missingText = () => NextResponse.json({ error: "text is required" }, { status: 400 });

// Runs a change and answers { ok: true }, or the error with status 500.
export function respond(change: () => void) {
  try {
    change();
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
