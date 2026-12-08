"use client";

import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "@/lib/projects";
import { useLang } from "@/components/LangProvider";

// ── shared pieces ────────────────────────────────────────────
// A dark rounded panel; the document view is built from these.
function Panel({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`bg-panel border border-panel-line rounded-xl ${className}`}>{children}</div>;
}

// The small caps label above a section ("OVERVIEW", "KEY METRICS").
function SectionLabel({ className = "mb-4", children }: { className?: string; children: ReactNode }) {
  return <div className={`font-mono text-xs text-panel-muted ${className}`}>{children}</div>;
}

// ── sandbox ─────────────────────────────────────────────────
function SandboxViewer({
  project,
  onShowReport,
}: {
  project: Project;
  onShowReport: () => void;
}) {
  const { lang } = useLang();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-2">
        <button
          onClick={onShowReport}
          className="font-mono text-xs px-3 py-1.5 rounded border border-accent text-accent bg-accent/10 hover:bg-accent/20 transition-colors"
        >
          {lang === "ko" ? "보고서 보기" : "View Report"}
        </button>
        <a
          href={project.sandboxUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto font-mono text-xs text-accent hover:text-accent-hover transition-colors"
        >
          {lang === "ko" ? "새 탭에서 열기 ↗" : "Open in new tab ↗"}
        </a>
      </div>

      {/* Frame */}
      <div className="flex justify-center">
        <div className="w-full">
          <div className="relative w-full aspect-video bg-[#0A0A0C] rounded-xl border border-panel-line overflow-hidden">
            <div className="flex items-center gap-2 px-4 h-9 bg-[#11141A] border-b border-panel-line">
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
              </div>
              <a
                href={project.sandboxUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 mx-4 h-5 bg-panel-raised rounded text-[10px] font-mono text-panel-muted flex items-center px-2 overflow-hidden hover:text-panel-fg transition-colors"
              >
                {project.sandboxUrl}
              </a>
            </div>
            <iframe
              src={project.sandboxUrl}
              className="w-full h-full border-0"
              title={project.title}
              sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-forms allow-top-navigation-by-user-activation"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// ── document ────────────────────────────────────────────────
// The three rows of a decision log entry, each with its own label color.
const decisionRows = [
  { key: "problem", label: "PROBLEM", labelClass: "text-bad", textClass: "text-panel-sub" },
  { key: "decision", label: "DECISION", labelClass: "text-accent", textClass: "text-panel-fg" },
  { key: "outcome", label: "OUTCOME", labelClass: "text-ok", textClass: "text-panel-sub" },
] as const;

function DocumentViewer({
  project,
  report,
}: {
  project: Project;
  report?: ReactNode;
}) {
  const { document: doc } = project;
  const { lang } = useLang();

  if (report) {
    return <Panel className="p-6 md:p-8">{report}</Panel>;
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Overview */}
      <Panel className="p-6">
        <SectionLabel className="mb-2">OVERVIEW</SectionLabel>
        <p className="text-panel-fg leading-relaxed whitespace-pre-line">{doc.overview[lang]}</p>
      </Panel>

      {/* KPI Cards */}
      <div>
        <SectionLabel>KEY METRICS</SectionLabel>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {doc.kpis.map((kpi, i) => (
            <Panel key={i} className="p-4 flex flex-col gap-2">
              <span className="font-mono text-[11px] text-panel-muted">{kpi.label[lang]}</span>
              <span className="text-2xl font-bold text-panel-fg whitespace-pre-line">{kpi.value[lang]}</span>
              {kpi.delta && (
                <span className={`font-mono text-[11px] whitespace-pre-line ${kpi.positive ? "text-ok" : "text-bad"}`}>
                  {kpi.delta[lang]}
                </span>
              )}
            </Panel>
          ))}
        </div>
      </div>

      {/* Core competencies / learnings */}
      {(doc.keywords?.length || doc.learnings) && (
        <Panel className="p-6">
          <SectionLabel>{lang === "ko" ? "핵심 역량 & 배운 점" : "Core Skills & Learnings"}</SectionLabel>
          {doc.keywords && doc.keywords.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {doc.keywords.map((kw, i) => (
                <span
                  key={i}
                  className="font-mono text-[11px] rounded-sm px-2 py-1 text-accent border border-accent/30 bg-accent/10"
                >
                  {kw[lang]}
                </span>
              ))}
            </div>
          )}
          {doc.learnings && <p className="text-panel-fg leading-relaxed">{doc.learnings[lang]}</p>}
        </Panel>
      )}

      {/* Decision Log */}
      {doc.decisionLog && doc.decisionLog.length > 0 && (
        <div>
          <SectionLabel>DECISION LOG</SectionLabel>
          <div className="flex flex-col gap-3">
            {doc.decisionLog.map((entry, i) => (
              <Panel key={i} className="overflow-hidden">
                {decisionRows.map((row, r) => (
                  <div
                    key={row.key}
                    className={`flex items-start gap-3 px-5 py-4 ${r < decisionRows.length - 1 ? "border-b border-panel-line" : ""}`}
                  >
                    <span className={`font-mono text-[10px] mt-0.5 shrink-0 ${row.labelClass}`}>{row.label}</span>
                    <p className={`text-sm leading-relaxed ${row.textClass}`}>{entry[row.key][lang]}</p>
                  </div>
                ))}
              </Panel>
            ))}
          </div>
        </div>
      )}

      {/* Attachments */}
      {doc.attachments && doc.attachments.length > 0 && (
        <Panel className="p-6">
          <SectionLabel>ATTACHMENTS</SectionLabel>
          <div className="flex flex-wrap gap-4">
            {doc.attachments.map((file) => (
              <a
                key={file.url}
                href={file.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-2 w-48"
              >
                {file.thumbnail ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={file.thumbnail}
                    alt={file.label}
                    className="w-full rounded-lg border border-panel-line group-hover:border-accent/50 transition-colors"
                  />
                ) : null}
                <span className="font-mono text-xs text-accent group-hover:text-accent-hover transition-colors">
                  {file.label} ↓
                </span>
              </a>
            ))}
          </div>
        </Panel>
      )}
    </div>
  );
}

// ── tabs ────────────────────────────────────────────────────
type Tab = "sandbox" | "document";

const tabs: { key: Tab; label: string }[] = [
  { key: "sandbox", label: "Sandbox Viewer" },
  { key: "document", label: "Document" },
];

export default function ProjectDetail({
  project,
  report,
}: {
  project: Project;
  report?: ReactNode;
}) {
  const [activeTab, setActiveTab] = useState<Tab>(
    project.hasLiveDemo === false ? "document" : "sandbox"
  );

  if (project.hasLiveDemo === false) {
    return <DocumentViewer project={project} report={report} />;
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Tab switcher */}
      <div className="flex items-center gap-1 bg-panel border border-panel-line rounded-lg p-1 w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`relative font-mono text-xs px-4 py-2 rounded transition-colors ${
              activeTab === tab.key ? "text-panel-fg" : "text-panel-muted hover:text-panel-fg"
            }`}
          >
            {activeTab === tab.key && (
              <motion.div
                layoutId="tab-indicator"
                className="absolute inset-0 bg-panel-raised border border-accent/30 rounded"
                transition={{ duration: 0.2 }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === "sandbox" ? (
            <SandboxViewer project={project} onShowReport={() => setActiveTab("document")} />
          ) : (
            <DocumentViewer project={project} report={report} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
