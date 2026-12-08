// Hex values of the section colors in app/globals.css (--color-accent,
// --color-work, --color-blog). Kept as hex here because cards append alpha
// to them ("#ff634755") and framer-motion animates between those values.
export const sectionColor = {
  ai: "#ff6347",
  work: "#b0c4de",
  blog: "#4682b4",
} as const;
