"use client";
import { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
import type { SiteCopy } from "@/lib/copy/schema";

const schema = z.object({
  name: z.string().min(2).max(100),
  contact: z.string().min(5).max(200),
  message: z.string().max(2000).optional(),
});

export function ContactForm({ copy }: { copy: SiteCopy }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});
    const fd = new FormData(e.currentTarget);
    const data = { name: fd.get("name") as string, contact: fd.get("contact") as string, message: fd.get("message") as string };
    const result = schema.safeParse(data);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const [key, msgs] of Object.entries(result.error.flatten().fieldErrors)) {
        if (msgs?.[0]) fieldErrors[key] = msgs[0];
      }
      setErrors(fieldErrors);
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(result.data) });
      if (res.ok) { setStatus("success"); trackEvent("contact_submit", { locale: "de" }); }
      else setStatus("error");
    } catch { setStatus("error"); }
  }

  if (status === "success") {
    return (<div className="bg-surface rounded-xl p-6 md:p-8 border border-line flex items-center justify-center min-h-[300px]"><p className="body-l text-success font-semibold text-center" role="status">{copy.form.successMessage}</p></div>);
  }

  return (
    <form onSubmit={handleSubmit} className="bg-surface rounded-xl p-6 md:p-8 border border-line space-y-4">
      <div>
        <label htmlFor="name" className="body-s font-semibold mb-1 block">{copy.form.nameLabel} *</label>
        <input id="name" name="name" type="text" required onFocus={() => trackEvent("form_focus", { form: "contact", field: "name" })}
          className="w-full rounded-lg border border-line px-4 py-3 bg-canvas text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent" placeholder={copy.form.namePlaceholder} />
        {errors.name && <p className="body-s text-error mt-1" role="alert">{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="contact" className="body-s font-semibold mb-1 block">{copy.form.contactLabel} *</label>
        <input id="contact" name="contact" type="text" required onFocus={() => trackEvent("form_focus", { form: "contact", field: "contact" })}
          className="w-full rounded-lg border border-line px-4 py-3 bg-canvas text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent" placeholder={copy.form.contactPlaceholder} />
        {errors.contact && <p className="body-s text-error mt-1" role="alert">{errors.contact}</p>}
      </div>
      <div>
        <label htmlFor="message" className="body-s font-semibold mb-1 block">{copy.form.messageLabel}</label>
        <textarea id="message" name="message" rows={4} onFocus={() => trackEvent("form_focus", { form: "contact", field: "message" })}
          className="w-full rounded-lg border border-line px-4 py-3 bg-canvas text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent resize-none" placeholder={copy.form.messagePlaceholder} />
      </div>
      <Button type="submit" className="w-full" disabled={status === "loading"}>{status === "loading" ? "..." : copy.form.submitLabel}</Button>
      <p className="body-s text-muted text-center">{copy.form.privacyNote}</p>
      {status === "error" && <p className="body-s text-error text-center" role="alert">{copy.form.errorMessage}</p>}
    </form>
  );
}
