"use client";

import { useRouter } from "next/navigation";

export default function BackLink({ fallbackHref, label }: { fallbackHref: string; label: string }) {
  const router = useRouter();

  return (
    <button
      onClick={() => {
        if (window.history.length > 1) router.back();
        else router.push(fallbackHref);
      }}
      className="fixed top-16 left-6 z-40 font-mono text-xs tracking-widest rounded-md border px-3 py-1.5 backdrop-blur cursor-pointer transition-colors text-fg border-accent/33 bg-[rgba(10,10,11,0.55)] hover:bg-accent/8"
    >
      {label}
    </button>
  );
}
