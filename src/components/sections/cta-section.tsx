"use client";
import { Phone } from "lucide-react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
import type { SiteCopy } from "@/lib/copy/schema";

export function CtaSection({ copy }: { copy: SiteCopy }) {
  return (
    <SectionWrapper variant="action">
      <Reveal trackSection="final_cta">
        <div className="text-center max-w-2xl mx-auto">
          <p className="kicker mb-4 !text-accent">{copy.cta.kicker}</p>
          <h2 className="display-l text-surface mb-6">{copy.cta.title}</h2>
          <p className="body-l text-surface/70 mb-8">{copy.cta.subtitle}</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#contact" onClick={() => trackEvent("cta_click", { locale: "de", page: "home", location: "final_cta" })}>
              <Button size="lg">{copy.cta.primaryCta}</Button>
            </a>
            <a href={`tel:${copy.contact.phone.replace(/\s/g, "")}`} className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 border border-surface/20 text-surface hover:bg-surface/10 transition-colors duration-fast">
              <Phone className="w-5 h-5" />{copy.contact.phone}
            </a>
          </div>
          <p className="body-s text-surface/50 mt-6">{copy.cta.privacyNote}</p>
        </div>
      </Reveal>
    </SectionWrapper>
  );
}
