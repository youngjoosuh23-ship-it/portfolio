import type { ReactNode } from "react";

// The dashed placeholder shown where a list has nothing in it yet.
export default function EmptyState({ children = "// empty" }: { children?: ReactNode }) {
  return (
    <div className="font-mono text-[11px] py-8 text-center border border-dashed rounded-2xl text-ghost border-line-faint">
      {children}
    </div>
  );
}
