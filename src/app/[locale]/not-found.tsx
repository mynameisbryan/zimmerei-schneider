import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <SectionWrapper variant="light">
      <div className="text-center py-12">
        <h1 className="display-l mb-4">404</h1>
        <p className="body-l text-ink-muted mb-8">Diese Seite wurde nicht gefunden.</p>
        <a href="/de"><Button>Zur Startseite</Button></a>
      </div>
    </SectionWrapper>
  );
}
