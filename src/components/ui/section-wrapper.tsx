import type { ReactNode } from "react";
type Variant = "light" | "contrast" | "proof" | "action" | "accent-soft" | "highlight-soft";
const styles: Record<Variant, string> = {
  light: "bg-canvas text-ink border-b border-line",
  contrast: "bg-ink text-surface",
  proof: "bg-surface text-ink border-b border-line",
  action: "bg-ink text-surface",
  "accent-soft": "bg-accent-soft text-ink border-b border-line",
  "highlight-soft": "bg-highlight-soft text-ink border-b border-line",
};
export function SectionWrapper({ variant = "light", id, children, className = "" }: { variant?: Variant; id?: string; children: ReactNode; className?: string }) {
  return (<section id={id} className={`${styles[variant]} ${className}`}><div className="section-container">{children}</div></section>);
}
