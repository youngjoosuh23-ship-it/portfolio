import { notFound } from "next/navigation";
import { getPostSlugs, importPost } from "@/lib/blog";
import LocalizedPost from "@/components/LocalizedPost";
import BackLink from "@/components/BackLink";
import PageMain from "@/components/ui/PageMain";

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export const dynamicParams = false;

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!getPostSlugs().includes(slug)) {
    notFound();
  }

  const [{ default: PostKo, metadata: koMeta }, { default: PostEn, metadata: enMeta }] = await Promise.all([
    importPost(slug, "ko"),
    importPost(slug, "en"),
  ]);

  return (
    <PageMain width="3xl">
      <BackLink fallbackHref={koMeta.category === "briefing" ? "/briefing" : "/blog"} label="← BACK" />

      <LocalizedPost
        koTitle={koMeta.title}
        enTitle={enMeta.title}
        date={koMeta.date}
        image={koMeta.image}
        ko={<PostKo />}
        en={<PostEn />}
      />
    </PageMain>
  );
}
