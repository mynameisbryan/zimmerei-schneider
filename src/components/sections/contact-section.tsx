import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Reveal } from "@/components/ui/reveal";
import { ContactForm } from "@/components/forms/contact-form";
import type { SiteCopy } from "@/lib/copy/schema";

export function ContactSection({ copy }: { copy: SiteCopy }) {
  return (
    <SectionWrapper variant="light" id="contact">
      <Reveal trackSection="contact">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <p className="kicker mb-4">{copy.contact.kicker}</p>
            <h2 className="display-l mb-6">{copy.contact.title}</h2>
            <p className="body-l text-ink-muted mb-8">{copy.contact.subtitle}</p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent mt-1 shrink-0" />
                <div>
                  <p className="body-m font-semibold">{copy.contact.company}</p>
                  <p className="body-m text-ink-muted">{copy.contact.address}</p>
                </div>
              </div>
              <a href={`tel:${copy.contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 group">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <span className="body-m group-hover:text-accent transition-colors">{copy.contact.phone}</span>
              </a>
              <a href={`mailto:${copy.contact.email}`} className="flex items-center gap-3 group">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <span className="body-m group-hover:text-accent transition-colors">{copy.contact.email}</span>
              </a>
              {copy.contact.hours && (
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-accent mt-1 shrink-0" />
                  <p className="body-m text-ink-muted">{copy.contact.hours}</p>
                </div>
              )}
            </div>
          </div>
          <ContactForm copy={copy} />
        </div>
      </Reveal>
    </SectionWrapper>
  );
}
