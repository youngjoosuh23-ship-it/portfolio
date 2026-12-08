"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Fragment, useEffect, useRef } from "react";
import type { ComponentType, ReactNode } from "react";
import type { Project } from "@/lib/projects";
import type { BilingualPost } from "@/lib/blog";
import type { Lang } from "@/lib/i18n";
import { sectionColor } from "@/lib/theme";
import { useLang } from "@/components/LangProvider";
import EmptyState from "@/components/ui/EmptyState";
import MoreLink from "@/components/ui/MoreLink";
import CareerCopilotCard from "@/components/demos/CareerCopilotCard";
import MatchaCard from "@/components/demos/MatchaCard";

const typeLabel: Record<Project["type"], string> = {
  ai: "AI",
  work: "WORK",
};

const sectionTitle: Record<Project["type"], string> = {
  ai: "AI",
  work: "Work Experience",
};

const sectionOrder: Project["type"][] = ["ai", "work"];

const blogText = {
  label: { ko: "BLOG", en: "BLOG" },
  title: { ko: "최근 글", en: "Recent Posts" },
  viewAll: { ko: "블로그 전체 보기 →", en: "View all posts →" },
};

const spring = { type: "spring", stiffness: 380, damping: 22 } as const;

// Animated product demos shown in place of the screenshot, one per project
const demos: Partial<Record<string, ComponentType<{ lang: Lang }>>> = {
  "career-copilot": CareerCopilotCard,
  matcha: MatchaCard,
};

// ── card parts ──────────────────────────────────────────────
// The glass card every project and post sits on: it lifts on hover and
// takes on its section's color.
function GlassCard({ href, color, children }: { href: string; color: string; children: ReactNode }) {
  return (
    <motion.div
      whileHover={{ scale: 1.035, y: -6 }}
      whileTap={{ scale: 0.97 }}
      transition={spring}
      style={{ position: "relative", zIndex: 1 }}
    >
      <Link href={href} className="block">
        <motion.div
          className="relative border rounded-2xl overflow-hidden flex flex-col"
          style={{
            backgroundColor: "rgba(12,12,14,0.55)",
            // --color-line, as hex so framer-motion can animate to the hover color
            borderColor: "#1a2129",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
          }}
          whileHover={{
            backgroundColor: "rgba(18,18,20,0.75)",
            borderColor: color + "55",
            boxShadow: `0 16px 40px rgba(0,0,0,0.5), 0 0 0 0.5px ${color}33`,
          }}
          transition={spring}
        >
          {children}

          <motion.div
            className="absolute inset-x-0 top-0 h-px"
            style={{ background: `linear-gradient(90deg, transparent, ${color}55, transparent)` }}
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
          />
        </motion.div>
      </Link>
    </motion.div>
  );
}

// A screenshot across the top of a card, fading into it.
function CardImage({ src, alt, className }: { src: string; alt: string; className: string }) {
  return (
    <div className="relative w-full overflow-hidden" style={{ height: 130 }}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 768px) 33vw, 100vw"
        className={`object-cover ${className}`}
        style={{ opacity: 0.88 }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to bottom, transparent 40%, rgba(10,10,11,0.95) 100%)" }}
      />
    </div>
  );
}

// The card's words: a meta line, the title, a summary, then any extras
// (tags) and the section-colored arrow.
function CardText({
  meta,
  metaRight,
  title,
  summary,
  color,
  children,
}: {
  meta: ReactNode;
  metaRight?: ReactNode;
  title: ReactNode;
  summary?: ReactNode;
  color: string;
  children?: ReactNode;
}) {
  return (
    <div className="p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-widest text-faint">{meta}</span>
        {metaRight && <span className="font-mono text-[10px] text-faint">{metaRight}</span>}
      </div>

      <h3 className="font-mono text-sm font-bold leading-snug text-card-title">{title}</h3>

      {summary && <p className="font-mono text-[11px] leading-relaxed text-faint">{summary}</p>}

      {children}

      <div className="flex justify-end">
        <span className="font-mono text-xs" style={{ color }}>→</span>
      </div>
    </div>
  );
}

// ── cards ──────────────────────────────────────────────────
function ProjectCard({ project }: { project: Project }) {
  const color = sectionColor[project.type];
  const { lang } = useLang();
  const Demo = demos[project.slug];

  return (
    <GlassCard href={`/projects/${project.slug}`} color={color}>
      {/* animated demo, or the image preview */}
      {Demo ? (
        <div className="relative w-full" aria-hidden>
          <Demo lang={lang} />
        </div>
      ) : (
        project.image && <CardImage src={project.image} alt={project.title} className="object-top" />
      )}

      <CardText
        meta={project.index ?? ""}
        metaRight={project.year}
        title={project.title}
        summary={project.description[lang]}
        color={color}
      >
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] px-1.5 py-0.5 rounded-md text-faint border border-line bg-[rgba(12,12,14,0.4)]"
            >
              {tag}
            </span>
          ))}
        </div>
      </CardText>
    </GlassCard>
  );
}

function BlogPreviewCard({ post }: { post: BilingualPost }) {
  const { lang } = useLang();
  const { title, summary } = post[lang];

  return (
    <GlassCard href={`/blog/${post.slug}`} color={sectionColor.blog}>
      {post.image && <CardImage src={post.image} alt={title} className="object-[50%_65%]" />}
      <CardText meta={post.date} title={title} summary={summary} color={sectionColor.blog} />
    </GlassCard>
  );
}

// ── drag-to-scroll wrapper ────────────────────────────────────
function DragScrollArea({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const dragState = useRef({ dragging: false, startY: 0, startScroll: 0, moved: false });

  const onMouseDown = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    dragState.current = { dragging: true, startY: e.clientY, startScroll: el.scrollTop, moved: false };
  };

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const state = dragState.current;
      const el = ref.current;
      if (!state.dragging || !el) return;
      const delta = e.clientY - state.startY;
      if (Math.abs(delta) > 4) state.moved = true;
      el.scrollTop = state.startScroll - delta;
    };
    const onMouseUp = () => {
      dragState.current.dragging = false;
    };
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, []);

  const onClickCapture = (e: React.MouseEvent) => {
    if (dragState.current.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <div
      ref={ref}
      onMouseDown={onMouseDown}
      onClickCapture={onClickCapture}
      className="max-h-[65vh] overflow-y-auto cursor-grab active:cursor-grabbing [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-line [&::-webkit-scrollbar-thumb]:rounded-full"
    >
      {children}
    </div>
  );
}

// ── column ─────────────────────────────────────────────────
// One column of the grid: a colored label with a count, a title, a rule,
// then its cards in a drag-to-scroll list (or the empty state).
function Column({
  index,
  color,
  label,
  title,
  count,
  footer,
  children,
}: {
  index: number;
  color: string;
  label: string;
  title: string;
  count: number;
  footer?: ReactNode;
  children: ReactNode;
}) {
  return (
    <motion.div
      className="flex flex-col gap-4 min-h-0"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }}
    >
      <div className="flex flex-col gap-1 shrink-0">
        <div className="flex items-center gap-2">
          <span
            className="font-mono text-[10px] tracking-[0.25em] px-2 py-0.5 rounded-sm"
            style={{ color, backgroundColor: color + "14", border: `1px solid ${color}33` }}
          >
            {label}
          </span>
          <span className="font-mono text-[10px] text-dim">{count}</span>
        </div>
        <h2 className="font-mono text-xs tracking-widest text-muted">{title}</h2>
        <div className="h-px w-full" style={{ backgroundColor: color + "33" }} />
      </div>

      {count === 0 ? (
        <EmptyState />
      ) : (
        <div className="flex-1 min-h-0 flex flex-col gap-3">
          <DragScrollArea>
            <div className="flex flex-col gap-3">{children}</div>
          </DragScrollArea>
          {footer}
        </div>
      )}
    </motion.div>
  );
}

// ── grid ─────────────────────────────────────────────────────
// AI, then the blog, then Work.
export default function ProjectGrid({ projects, posts = [] }: { projects: Project[]; posts?: BilingualPost[] }) {
  const { lang } = useLang();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {sectionOrder.map((type, i) => {
        const group = projects.filter((p) => p.type === type);
        return (
          <Fragment key={type}>
            <Column
              index={i}
              color={sectionColor[type]}
              label={typeLabel[type]}
              title={sectionTitle[type]}
              count={group.length}
            >
              {group.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </Column>

            {type === "ai" && (
              <Column
                index={i + 1}
                color={sectionColor.blog}
                label={blogText.label[lang]}
                title={blogText.title[lang]}
                count={posts.length}
                footer={<MoreLink href="/blog">{blogText.viewAll[lang]}</MoreLink>}
              >
                {posts.map((post) => (
                  <BlogPreviewCard key={post.slug} post={post} />
                ))}
              </Column>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
