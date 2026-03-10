import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Reveal } from "@/components/ui/reveal";
import type { SiteCopy } from "@/lib/copy/schema";

export function TrustSection({ copy }: { copy: SiteCopy }) {
  return (
    <SectionWrapper variant="proof" id="trust">
      <Reveal trackSection="trust">
        <p className="kicker mb-4">{copy.trust.kicker}</p>
        <h2 className="display-l mb-12">{copy.trust.title}</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-16">
          {copy.trust.stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="display-l text-highlight font-heading">{stat.value}</p>
              <p className="body-s text-muted mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
        {copy.trust.testimonials.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {copy.trust.testimonials.map((t) => (
              <div key={t.name} className="bg-canvas rounded-xl p-6 border border-line">
                <p className="body-m text-ink-muted italic mb-4">&ldquo;{t.quote}&rdquo;</p>
                <p className="body-m font-semibold text-ink">{t.name}</p>
                <p className="body-s text-muted">{t.role}</p>
              </div>
            ))}
          </div>
        )}
      </Reveal>
    </SectionWrapper>
  );
}
