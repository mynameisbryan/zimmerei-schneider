import { type ButtonHTMLAttributes, forwardRef } from "react";
type Variant = "primary" | "secondary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> { variant?: Variant; size?: Size }
const v: Record<Variant, string> = {
  primary: "bg-accent text-accent-text font-semibold hover:bg-accent-hover shadow-panel hover:shadow-panel-hover",
  secondary: "border border-line text-ink hover:bg-surface",
  outline: "border border-accent text-accent hover:bg-accent-soft",
  ghost: "text-ink-muted hover:text-ink hover:bg-surface",
};
const s: Record<Size, string> = { sm: "h-10 px-4 text-sm rounded-lg", md: "h-11 px-5 text-sm rounded-xl", lg: "h-12 px-6 text-base rounded-xl" };
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className = "", children, ...props }, ref) => (
    <button ref={ref} className={`inline-flex items-center justify-center gap-2 transition-all duration-fast ease-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-50 disabled:pointer-events-none ${v[variant]} ${s[size]} ${className}`} {...props}>{children}</button>
  )
);
Button.displayName = "Button";
