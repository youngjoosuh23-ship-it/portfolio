"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { useLang } from "@/components/LangProvider";

// The post's title and date; over a cover image the date takes a lighter ink.
function TitleBlock({ title, date, overImage }: { title: string; date: string; overImage?: boolean }) {
  return (
    <>
      <h1 className="font-mono text-3xl md:text-4xl font-bold tracking-tight mb-2 text-fg">{title}</h1>
      <span className={`font-mono text-[11px] tracking-widest ${overImage ? "text-[#cddbe8]" : "text-faint"}`}>
        {date}
      </span>
    </>
  );
}

export default function LocalizedPost({
  koTitle,
  enTitle,
  date,
  image,
  ko,
  en,
}: {
  koTitle: string;
  enTitle: string;
  date: string;
  image?: string;
  ko: ReactNode;
  en: ReactNode;
}) {
  const { lang } = useLang();
  const title = lang === "en" ? enTitle : koTitle;

  return (
    <div className="flex flex-col gap-8">
      {image ? (
        <div className="relative w-full overflow-hidden rounded-2xl" style={{ height: 250 }}>
          <Image
            src={image}
            alt={title}
            fill
            sizes="768px"
            priority
            className="object-cover"
            style={{ objectPosition: "50% 65%" }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(10,10,11,0.95) 0%, rgba(10,10,11,0.35) 55%, transparent 100%)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 p-6">
            <TitleBlock title={title} date={date} overImage />
          </div>
        </div>
      ) : (
        <header>
          <TitleBlock title={title} date={date} />
        </header>
      )}

      <article className="[&_img]:max-w-full [&_img]:h-auto [&_img]:box-border [&_img]:rounded-xl [&_img]:border [&_img]:border-line [&_img]:bg-[#0c0c0e] [&_img]:p-2 [&_img]:shadow-[0_2px_8px_rgba(0,0,0,0.3)]">
        {lang === "en" ? en : ko}
      </article>
    </div>
  );
}
