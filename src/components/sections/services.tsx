import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Reveal } from "@/components/ui/reveal";
import Image from "next/image";
import type { SiteCopy } from "@/lib/copy/schema";

export function ServicesSection({ copy }: { copy: SiteCopy }) {
  return (
    <SectionWrapper variant="light" id="services">
      <Reveal trackSection="services">
        <p className="kicker mb-4">{copy.services.kicker}</p>
        <h2 className="display-l mb-12">{copy.services.title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {copy.services.items.map((service) => (
            <div key={service.title} className="bg-surface rounded-xl p-6 md:p-8 border border-line hover:-translate-y-1 hover:shadow-panel-hover transition-all duration-fast overflow-hidden">
              {service.image && (
                <div className="relative aspect-[16/10] -mx-6 -mt-6 md:-mx-8 md:-mt-8 mb-6">
                  <Image src={service.image} alt={service.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                </div>
              )}
              <h3 className="heading-m mb-3">{service.title}</h3>
              <p className="body-m text-ink-muted">{service.description}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </SectionWrapper>
  );
}
