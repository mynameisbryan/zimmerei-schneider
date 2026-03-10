import { SectionWrapper } from "@/components/ui/section-wrapper";

export default function DatenschutzPage() {
  return (
    <SectionWrapper variant="light">
      <h1 className="display-l mb-8">Datenschutzerklaerung</h1>
      <div className="body-m text-ink-muted space-y-6 max-w-2xl">
        <section>
          <h2 className="heading-m text-ink mb-2">1. Verantwortlicher</h2>
          <p>Zimmerei & Holzbau Schneider OHG, Auf der Heide 23, 53547 Leubsdorf</p>
          <p>E-Mail: info@zh-schneider.de</p>
        </section>
        <section>
          <h2 className="heading-m text-ink mb-2">2. Erhebung und Speicherung personenbezogener Daten</h2>
          <p>Beim Besuch dieser Website werden automatisch Informationen allgemeiner Natur erfasst (Server-Logfiles). Diese Informationen umfassen die Art des Webbrowsers, das verwendete Betriebssystem, den Domainnamen Ihres Internet-Service-Providers, Ihre IP-Adresse und Aehnliches.</p>
        </section>
        <section>
          <h2 className="heading-m text-ink mb-2">3. Kontaktformular</h2>
          <p>Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und fuer den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.</p>
        </section>
        <section>
          <h2 className="heading-m text-ink mb-2">4. Ihre Rechte</h2>
          <p>Sie haben das Recht auf Auskunft, Berichtigung, Loeschung, Einschraenkung der Verarbeitung, Datenuebertragbarkeit und Widerspruch. Wenden Sie sich dazu an die oben genannte Kontaktadresse.</p>
        </section>
      </div>
    </SectionWrapper>
  );
}
