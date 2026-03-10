"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import type { SiteCopy } from "@/lib/copy/schema";

export function Header({ copy }: { copy: SiteCopy }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 h-16 md:h-18 bg-canvas/80 backdrop-blur-md border-b border-line">
      <nav className="mx-auto max-w-5xl px-6 h-full flex items-center justify-between" aria-label="Main navigation">
        <a href="#" className="flex items-center gap-3">
          <Image src="/images/logo.png" alt="Zimmerei Schneider Logo" width={40} height={40} className="h-10 w-auto" />
          <span className="font-heading font-bold text-lg text-ink hidden sm:inline">Schneider</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {copy.nav.items.map((item) => (
            <a key={item.href} href={item.href} className="body-s text-ink-muted hover:text-ink transition-colors">{item.label}</a>
          ))}
          <a href="#contact"><Button size="sm">{copy.nav.cta}</Button></a>
        </div>
        <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>
      {open && (
        <div className="md:hidden fixed inset-0 top-16 z-40 bg-canvas/95 backdrop-blur-sm" role="dialog" aria-label="Mobile navigation">
          <div className="flex flex-col items-center gap-6 pt-12">
            {copy.nav.items.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="text-lg font-heading text-ink">{item.label}</a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)}><Button>{copy.nav.cta}</Button></a>
          </div>
        </div>
      )}
    </header>
  );
}
