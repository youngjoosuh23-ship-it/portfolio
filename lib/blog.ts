import fs from "fs";
import path from "path";

const BLOG_DIR = path.join(process.cwd(), "content/blog");

import type { Lang } from "./i18n";

export type PostMetadata = {
  title: string;
  date: string;
  summary?: string;
  image?: string;
  category?: string; // "briefing" = daily briefing; omitted = regular blog post
};

export type BilingualPost = {
  slug: string;
  date: string;
  image?: string;
  category?: string;
  ko: { title: string; summary?: string };
  en: { title: string; summary?: string };
};

export function getPostSlugs(): string[] {
  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".mdx") && !file.endsWith(".en.mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export function hasTranslation(slug: string): boolean {
  return fs.existsSync(path.join(BLOG_DIR, `${slug}.en.mdx`));
}

export async function importPost(slug: string, lang: Lang) {
  const file = lang === "en" && hasTranslation(slug) ? `${slug}.en` : slug;
  return (await import(`@/content/blog/${file}.mdx`)) as {
    default: React.ComponentType;
    metadata: PostMetadata;
  };
}

export async function getAllPostsBilingual(): Promise<BilingualPost[]> {
  const slugs = getPostSlugs();
  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const [ko, en] = await Promise.all([importPost(slug, "ko"), importPost(slug, "en")]);
      return {
        slug,
        date: ko.metadata.date,
        image: ko.metadata.image,
        category: ko.metadata.category,
        ko: { title: ko.metadata.title, summary: ko.metadata.summary },
        en: { title: en.metadata.title, summary: en.metadata.summary },
      };
    })
  );
  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

const isBriefing = (post: BilingualPost) => post.category === "briefing";

// Regular posts, for /blog and the home page; briefings have their own page.
export async function getBlogPosts(): Promise<BilingualPost[]> {
  return (await getAllPostsBilingual()).filter((post) => !isBriefing(post));
}

export async function getBriefingPosts(): Promise<BilingualPost[]> {
  return (await getAllPostsBilingual()).filter(isBriefing);
}
