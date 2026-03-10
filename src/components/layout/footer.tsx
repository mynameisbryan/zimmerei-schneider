import type { SiteCopy } from "@/lib/copy/schema";
export function Footer({ copy }: { copy: SiteCopy }) {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-surface/70 py-12 md:py-16">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <p className="font-heading font-bold text-surface mb-2">{copy.contact.company}</p>
            <p className="body-s">{copy.contact.address}</p>
            <a href={`tel:${copy.contact.phone.replace(/\s/g, "")}`} className="body-s block hover:text-surface transition-colors">{copy.contact.phone}</a>
            <a href={`mailto:${copy.contact.email}`} className="body-s block hover:text-surface transition-colors">{copy.contact.email}</a>
          </div>
          <div>
            <p className="body-s font-semibold text-surface mb-2">Navigation</p>
            {copy.nav.items.map((item) => (
              <a key={item.href} href={item.href} className="body-s block py-1 hover:text-surface transition-colors">{item.label}</a>
            ))}
          </div>
          <div>
            <p className="body-s font-semibold text-surface mb-2">Rechtliches</p>
            <a href="/de/impressum" className="body-s block py-1 hover:text-surface transition-colors">Impressum</a>
            <a href="/de/datenschutz" className="body-s block py-1 hover:text-surface transition-colors">Datenschutz</a>
          </div>
        </div>
        <div className="border-t border-surface/10 mt-8 pt-8 text-center">
          <p className="body-s">&copy; {year} {copy.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
