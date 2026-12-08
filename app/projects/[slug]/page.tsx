import { notFound } from "next/navigation";
import Link from "next/link";
import { getProject, hasReport, projects } from "@/lib/projects";
import ProjectDetail from "@/components/ProjectDetail";
import LocalizedText from "@/components/LocalizedText";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  let report: React.ReactNode | undefined;
  if (hasReport(slug)) {
    const { default: ReportContent } = await import(`@/content/reports/${slug}.mdx`);
    report = <ReportContent />;
  }

  return (
    <main className="min-h-screen px-6 py-10 max-w-6xl mx-auto w-full">
      {/* Back nav */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 font-mono text-xs transition-colors mb-10 text-muted hover:text-fg"
      >
        ← HOME
      </Link>

      {/* Project header */}
      <header className="mb-10">
        <div className="flex items-center gap-3 mb-3">
          {project.index && (
            <>
              <span className="font-mono text-[11px] tracking-wider text-steel">
                {project.index}
              </span>
              <span className="font-mono text-[11px] text-dim">/</span>
            </>
          )}
          <span className="font-mono text-[11px] text-steel">{project.year}</span>
        </div>

        <h1 className="font-mono text-3xl md:text-4xl font-bold mb-2 text-fg">
          {project.title}
        </h1>
        <p className="font-mono text-sm mb-5 text-steel-dim">
          <LocalizedText text={project.subtitle} />
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[11px] rounded-sm px-2 py-0.5 text-steel border border-line"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-6 h-px bg-line-faint" />
      </header>

      {/* Detail tabs */}
      <ProjectDetail project={project} report={report} />
    </main>
  );
}
