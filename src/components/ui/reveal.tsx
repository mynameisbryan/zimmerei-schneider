"use client";
import { useEffect, useRef, type ReactNode } from "react";
export function Reveal({ children, className = "", trackSection }: { children: ReactNode; className?: string; trackSection?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        el.classList.add("animate-in");
        if (trackSection) window.dataLayer?.push({ event: "section_view", section: trackSection });
        obs.unobserve(el);
      }
    }, { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [trackSection]);
  return (<div ref={ref} className={`opacity-0 translate-y-6 transition-all duration-base ease-smooth ${className}`}>{children}</div>);
}
