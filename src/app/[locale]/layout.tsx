import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MobileStickyCtaBar } from "@/components/layout/mobile-sticky-cta";
import { getCopy } from "@/lib/copy";

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const copy = getCopy(locale);
  return (
    <div lang={locale}>
      <a href="#main-content" className="skip-link">Zum Inhalt springen</a>
      <Header copy={copy} />
      <main id="main-content">{children}</main>
      <Footer copy={copy} />
      <MobileStickyCtaBar label={copy.mobileCta} />
    </div>
  );
}
