import { projects } from "@/lib/projects";
import { getBlogPosts } from "@/lib/blog";
import ProjectGrid from "@/components/ProjectGrid";
import RotatingWord from "@/components/RotatingWord";
import PageMain from "@/components/ui/PageMain";

const contacts = [
  { href: "tel:+821097881938", label: "+82 010-9788-1938" },
  { href: "https://www.linkedin.com/in/youngjoosuh23", label: "linkedin.com/in/youngjoosuh23", external: true },
  { href: "mailto:youngjoosuh23@gmail.com", label: "youngjoosuh23@gmail.com" },
];

const resumes = [
  { href: "/resume/youngjoo-suh-resume-en.pdf", label: "EN ↓" },
  { href: "/resume/youngjoo-suh-resume-kr.pdf", label: "KR ↓" },
];

export default async function Home() {
  const posts = await getBlogPosts();

  return (
    <PageMain width="7xl">
      {/* Header */}
      <header className="flex flex-col gap-4 shrink-0">
        <div className="flex flex-col gap-3">
          <h1 className="font-mono text-4xl md:text-5xl font-bold tracking-tight text-fg">Youngjoo Suh</h1>
          <p className="font-mono text-xs md:text-sm tracking-wide text-muted">
            Building ideas around <RotatingWord />.
          </p>

          {/* Contact */}
          <div className="font-mono text-[11px] flex flex-row flex-wrap gap-x-6 gap-y-1 mt-1 text-muted">
            {contacts.map((c) => (
              <a
                key={c.href}
                href={c.href}
                {...(c.external && { target: "_blank", rel: "noopener noreferrer" })}
                className="transition-colors hover:text-fg"
              >
                {c.label}
              </a>
            ))}
          </div>

          {/* Resume */}
          <div className="flex items-center gap-2 mt-1">
            <span className="font-mono text-[10px] tracking-widest text-faint">RESUME</span>
            {resumes.map((r) => (
              <a
                key={r.href}
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs px-3 py-1.5 rounded-md border border-accent/33 text-accent transition-colors hover:bg-accent/8"
              >
                {r.label}
              </a>
            ))}
          </div>
        </div>
      </header>

      {/* Grid */}
      <div className="flex-1 min-h-0">
        <ProjectGrid projects={projects} posts={posts} />
      </div>

      {/* Footer */}
      <footer className="pt-6 flex items-center justify-between shrink-0 border-t border-line">
        <span className="font-mono text-[10px] tracking-widest text-dim">Youngjoo Suh</span>
        <span className="font-mono text-[10px] text-dim">{new Date().getFullYear()}</span>
      </footer>
    </PageMain>
  );
}
