import { SectionWrapper } from "@/components/ui/section-wrapper";

export default function ImpressumPage() {
  return (
    <SectionWrapper variant="light">
      <h1 className="display-l mb-8">Impressum</h1>
      <div className="body-m text-ink-muted space-y-4 max-w-2xl">
        <div>
          <p className="font-semibold text-ink">Zimmerei & Holzbau Schneider OHG</p>
          <p>Auf der Heide 23</p>
          <p>53547 Leubsdorf</p>
        </div>
        <div>
          <p><strong>Kontakt:</strong></p>
          <p>Telefon: 0 26 44 / 35 02</p>
          <p>Telefax: 0 26 44 / 36 50</p>
          <p>E-Mail: info@zh-schneider.de</p>
        </div>
        <div>
          <p><strong>Rechtsform:</strong> Offene Handelsgesellschaft (OHG)</p>
        </div>
        <div>
          <p className="body-s text-muted mt-8">
            Angaben gemäß § 5 TMG. Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV:
            Zimmerei & Holzbau Schneider OHG, Auf der Heide 23, 53547 Leubsdorf.
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
