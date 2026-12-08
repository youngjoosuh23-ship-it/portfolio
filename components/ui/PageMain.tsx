import type { ReactNode } from "react";

const widths = {
  "3xl": "max-w-3xl",
  "5xl": "max-w-5xl",
  "7xl": "max-w-7xl",
} as const;

// The centered column every page sits in, below the nav.
export default function PageMain({ width, children }: { width: keyof typeof widths; children: ReactNode }) {
  return (
    <main className={`px-6 py-8 ${widths[width]} mx-auto w-full min-h-[calc(100vh-2.5rem)] flex flex-col gap-8`}>
      {children}
    </main>
  );
}
