"use client";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
export function MobileStickyCtaBar({ label }: { label: string }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-canvas/95 backdrop-blur-sm border-t border-line px-4 py-3">
      <a href="#contact" onClick={() => trackEvent("mobile_sticky_cta_click")}>
        <Button className="w-full">{label}</Button>
      </a>
    </div>
  );
}
