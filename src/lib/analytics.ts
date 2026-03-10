declare global { interface Window { dataLayer?: Array<Record<string, unknown>> } }
type AnalyticsEvent =
  | "hero_primary_click" | "hero_secondary_click" | "section_view"
  | "contact_submit" | "form_focus" | "form_abandon"
  | "cta_click" | "mobile_sticky_cta_click";
export function trackEvent(event: AnalyticsEvent, payload?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...payload });
}
