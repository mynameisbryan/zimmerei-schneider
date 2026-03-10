"use client";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { trackEvent } from "@/lib/analytics";
import Image from "next/image";
import type { SiteCopy } from "@/lib/copy/schema";

/* Hero image path — set to a crawl-data image copied to public/images/, or null for text-only layout */
const HERO_IMAGE: string | null = "/images/hero.jpg";

export function HeroSection({ copy }: { copy: SiteCopy }) {
  return (
    <section className="relative min-h-[80vh] flex items-center bg-canvas overflow-hidden">
      <div className="section-container">
        <div className={HERO_IMAGE ? "grid md:grid-cols-2 gap-12 items-center" : ""}>
          <Reveal trackSection="hero">
            <p className="kicker mb-4">{copy.hero.kicker}</p>
            <h1 className="display-xl max-w-3xl mb-6">{copy.hero.title}</h1>
            <p className="body-l text-ink-muted max-w-2xl mb-8">{copy.hero.subtitle}</p>
            <div className="flex items-center gap-6 mb-8 flex-wrap">
              {copy.hero.signals.map((s) => (
                <span key={s} className="body-s text-muted">{s}</span>
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              <a href="#contact" onClick={() => trackEvent("hero_primary_click", { locale: "de", page: "home" })}>
                <Button size="lg">{copy.hero.primaryCta}</Button>
              </a>
              <a href="#services" onClick={() => trackEvent("hero_secondary_click", { locale: "de", page: "home" })}>
                <Button variant="secondary" size="lg">{copy.hero.secondaryCta}</Button>
              </a>
            </div>
          </Reveal>
          {HERO_IMAGE && (
            <Reveal>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-panel">
                <Image src={HERO_IMAGE} alt={copy.hero.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" priority />
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
