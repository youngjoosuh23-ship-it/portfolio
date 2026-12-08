import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
  h1: ({ children }) => (
    <h1 className="font-mono text-2xl md:text-3xl font-bold mt-10 mb-4 text-fg">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="font-mono text-xl md:text-2xl font-bold mt-8 mb-3 text-fg">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="font-mono text-lg font-bold mt-6 mb-2 text-[#d7e4ee]">
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="leading-relaxed mb-4 text-prose">
      {children}
    </p>
  ),
  a: ({ children, href }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline transition-colors text-muted hover:text-fg"
    >
      {children}
    </a>
  ),
  ul: ({ children }) => <ul className="list-disc pl-6 mb-4 space-y-1 text-prose">{children}</ul>,
  ol: ({ children }) => <ol className="list-decimal pl-6 mb-4 space-y-1 text-prose">{children}</ol>,
  blockquote: ({ children }) => (
    <blockquote
      className="pl-4 italic my-4 border-l-2 border-steel-dim text-[#8da6bc]"
    >
      {children}
    </blockquote>
  ),
  code: ({ children }) => (
    <code
      className="font-mono text-sm px-1.5 py-0.5 rounded-sm bg-line-faint text-muted"
    >
      {children}
    </code>
  ),
  pre: ({ children }) => (
    <pre
      className="font-mono text-sm p-4 rounded-md overflow-x-auto mb-4 bg-line-faint border border-line"
    >
      {children}
    </pre>
  ),
  img: (props) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...props}
      alt={props.alt ?? ""}
      className="w-full rounded-md my-6 border border-line"
    />
  ),
  hr: () => <hr className="my-8 border-line" />,
  table: ({ children }) => (
    <table className="w-full text-sm mb-6 border-collapse text-prose">
      {children}
    </table>
  ),
  th: ({ children }) => (
    <th
      className="font-mono text-left px-3 py-2 border-b text-fg border-line"
    >
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="px-3 py-2 border-b border-line">
      {children}
    </td>
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
