"use client";

import Link from "next/link";
import { useLang } from "@/components/LangProvider";
import EmptyState from "@/components/ui/EmptyState";
import MoreLink from "@/components/ui/MoreLink";
import PageHeader from "@/components/ui/PageHeader";
import PageMain from "@/components/ui/PageMain";
import type { BilingualPost } from "@/lib/blog";
import type { L } from "@/lib/i18n";

const t = {
  title: { ko: "Blog", en: "Blog" },
  tagline: { ko: "무언가를 만드는 것에 대한 기록.", en: "Notes on building things." },
  empty: { ko: "아직 글이 없습니다", en: "no posts yet" },
};

export default function BlogList({
  posts,
  title = t.title,
  tagline = t.tagline,
  link,
}: {
  posts: BilingualPost[];
  title?: L;
  tagline?: L;
  link?: { href: string; label: L };
}) {
  const { lang } = useLang();

  return (
    <PageMain width="5xl">
      <PageHeader title={title[lang]} tagline={tagline[lang]}>
        {link && <MoreLink href={link.href}>{link.label[lang]}</MoreLink>}
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {posts.length === 0 ? (
          <EmptyState>{t.empty[lang]}</EmptyState>
        ) : (
          posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block rounded-xl border border-line p-5 transition-colors hover:bg-accent/3"
            >
              <h2 className="font-mono text-base font-bold mb-1 text-fg">{post[lang].title}</h2>
              <span className="font-mono text-[10px] tracking-widest mb-2 block text-faint">{post.date}</span>
              {post[lang].summary && (
                <p className="font-mono text-[12px] leading-relaxed text-faint">{post[lang].summary}</p>
              )}
            </Link>
          ))
        )}
      </div>
    </PageMain>
  );
}
