import type { ReactNode } from "react";

// A page's title and one-line tagline, with room for a link under them.
export default function PageHeader({
  title,
  tagline,
  children,
}: {
  title: ReactNode;
  tagline: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="flex flex-col gap-2">
      <h1 className="font-mono text-3xl md:text-4xl font-bold tracking-tight text-fg">{title}</h1>
      <p className="font-mono text-xs md:text-sm tracking-wide text-muted">{tagline}</p>
      {children}
    </header>
  );
}
