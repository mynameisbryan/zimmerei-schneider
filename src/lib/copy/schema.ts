export interface SiteCopy {
  meta: { title: string; description: string };
  nav: { items: Array<{ label: string; href: string }>; cta: string };
  hero: {
    kicker: string; title: string; subtitle: string;
    primaryCta: string; secondaryCta: string; signals: string[];
  };
  services: {
    kicker: string; title: string;
    items: Array<{ title: string; description: string; image?: string }>;
  };
  trust: {
    kicker: string; title: string;
    stats: Array<{ value: string; label: string }>;
    testimonials: Array<{ quote: string; name: string; role: string }>;
  };
  cta: { kicker: string; title: string; subtitle: string; primaryCta: string; privacyNote: string };
  contact: {
    kicker: string; title: string; subtitle: string;
    company: string; address: string; phone: string; email: string; hours?: string;
  };
  form: {
    nameLabel: string; namePlaceholder: string;
    contactLabel: string; contactPlaceholder: string;
    messageLabel: string; messagePlaceholder: string;
    submitLabel: string; privacyNote: string;
    successMessage: string; errorMessage: string;
  };
  mobileCta: string;
  footer: { copyright: string };
}
