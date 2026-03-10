import { getCopy } from "@/lib/copy";
import { HeroSection } from "@/components/sections/hero";
import { ServicesSection } from "@/components/sections/services";
import { TrustSection } from "@/components/sections/trust";
import { CtaSection } from "@/components/sections/cta-section";
import { ContactSection } from "@/components/sections/contact-section";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const copy = getCopy(locale);
  return (
    <>
      <HeroSection copy={copy} />
      <ServicesSection copy={copy} />
      <TrustSection copy={copy} />
      <CtaSection copy={copy} />
      <ContactSection copy={copy} />
    </>
  );
}
