import Link from "next/link";
import type { ReactNode } from "react";

// A small text link to a fuller page ("View all posts →").
export default function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-mono text-[11px] transition-colors self-start text-faint hover:text-fg">
      {children}
    </Link>
  );
}
