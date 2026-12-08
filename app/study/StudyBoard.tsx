"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { StudyNote } from "@/lib/study";
import EmptyState from "@/components/ui/EmptyState";

const buttonClass = "font-mono text-[11px] tracking-widest rounded-lg border border-line px-3 py-1.5";

// A note's text box with Save and Cancel: used to write a new note and to
// edit an existing one.
function NoteEditor({
  value,
  onChange,
  onCancel,
  busy,
  placeholder,
}: {
  value: string;
  onChange: (text: string) => void;
  onCancel: () => void;
  busy: boolean;
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={4}
        autoFocus
        className="font-mono text-[13px] rounded-xl border border-line p-3 bg-transparent resize-none outline-none text-fg"
      />
      <div className="flex items-center gap-2">
        <button type="submit" disabled={busy} className={`${buttonClass} text-fg disabled:opacity-50`}>
          {busy ? "저장 중..." : "저장"}
        </button>
        <button type="button" onClick={onCancel} className={`${buttonClass} text-faint`}>
          취소
        </button>
      </div>
    </div>
  );
}

export default function StudyBoard({ notes, editable }: { notes: StudyNote[]; editable: boolean }) {
  const router = useRouter();
  const [newText, setNewText] = useState("");
  const [creating, setCreating] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftText, setDraftText] = useState("");
  const [busy, setBusy] = useState(false);

  // Sends one change to the notes API; on success refreshes the list and
  // returns true.
  async function request(url: string, method: "POST" | "PATCH" | "DELETE", text?: string) {
    setBusy(true);
    const res = await fetch(url, {
      method,
      ...(text !== undefined && {
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      }),
    });
    setBusy(false);
    if (res.ok) router.refresh();
    return res.ok;
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!newText.trim()) return;
    if (await request("/api/study", "POST", newText)) {
      setNewText("");
      setCreating(false);
    }
  }

  function startEdit(note: StudyNote) {
    setEditingId(note.id);
    setDraftText(note.text);
  }

  async function saveEdit(e: React.FormEvent, id: string) {
    e.preventDefault();
    if (!draftText.trim()) return;
    if (await request(`/api/study/${id}`, "PATCH", draftText)) setEditingId(null);
  }

  return (
    <div className="flex flex-col gap-4">
      {editable &&
        (creating ? (
          <form onSubmit={handleCreate}>
            <NoteEditor
              value={newText}
              onChange={setNewText}
              onCancel={() => {
                setCreating(false);
                setNewText("");
              }}
              busy={busy}
              placeholder="지금 공부한 거, 바로..."
            />
          </form>
        ) : (
          <button
            onClick={() => setCreating(true)}
            className={`self-start ${buttonClass} transition-colors text-muted hover:bg-accent/3`}
          >
            + 새 메모
          </button>
        ))}

      {notes.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="flex flex-col gap-3">
          {notes.map((note) => (
            <div key={note.id} className="rounded-xl border border-line p-4">
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-mono text-[10px] tracking-widest text-faint">
                  {note.updatedAt ? `${note.updatedAt} (수정됨)` : note.date}
                </span>
                {editable && editingId !== note.id && (
                  <div className="flex items-center gap-2">
                    <button onClick={() => startEdit(note)} className="font-mono text-[10px] text-blog">
                      수정
                    </button>
                    <button
                      onClick={() => request(`/api/study/${note.id}`, "DELETE")}
                      disabled={busy}
                      className="font-mono text-[10px] text-[#e05252]"
                    >
                      삭제
                    </button>
                  </div>
                )}
              </div>

              {editingId === note.id ? (
                <form onSubmit={(e) => saveEdit(e, note.id)}>
                  <NoteEditor value={draftText} onChange={setDraftText} onCancel={() => setEditingId(null)} busy={busy} />
                </form>
              ) : (
                <p className="font-mono text-[13px] leading-relaxed whitespace-pre-wrap text-fg">{note.text}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
