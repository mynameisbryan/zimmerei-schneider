import { Button } from "@/components/ui/button";
import type { SiteCopy } from "@/lib/copy/schema";

export function ContactForm({ copy }: { copy: SiteCopy }) {
  return (
    <form className="bg-surface rounded-xl p-6 md:p-8 border border-line space-y-5">
      {/* Name */}
      <div>
        <label htmlFor="name" className="body-s font-semibold mb-1 block">
          {copy.form.nameLabel}
        </label>
        <input
          id="name"
          name="name"
          type="text"
          className="w-full rounded-lg border border-line px-4 py-3 bg-canvas text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent"
          placeholder={copy.form.namePlaceholder}
        />
      </div>

      {/* Ort */}
      <div>
        <label htmlFor="ort" className="body-s font-semibold mb-1 block">
          {copy.form.ortLabel}
        </label>
        <input
          id="ort"
          name="ort"
          type="text"
          className="w-full rounded-lg border border-line px-4 py-3 bg-canvas text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent"
          placeholder={copy.form.ortPlaceholder}
        />
      </div>

      {/* Leistung */}
      <div>
        <label htmlFor="leistung" className="body-s font-semibold mb-1 block">
          {copy.form.leistungLabel}
        </label>
        <select
          id="leistung"
          name="leistung"
          className="w-full rounded-lg border border-line px-4 py-3 bg-canvas text-ink focus:outline-none focus:ring-2 focus:ring-accent appearance-none"
        >
          <option value="">Bitte wählen</option>
          {copy.form.leistungOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      {/* Bevorzugter Kontakt */}
      <fieldset>
        <legend className="body-s font-semibold mb-2">
          {copy.form.kontaktLabel}
        </legend>
        <div className="flex gap-6">
          {copy.form.kontaktOptions.map((opt, i) => (
            <label key={opt} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="kontakt"
                value={opt}
                defaultChecked={i === 0}
                className="w-4 h-4 accent-accent"
              />
              <span className="body-m">{opt}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <Button type="button" className="w-full">
        {copy.form.submitLabel}
      </Button>
      <p className="body-s text-muted text-center">{copy.form.privacyNote}</p>
    </form>
  );
}
