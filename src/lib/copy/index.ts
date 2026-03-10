import type { SiteCopy } from "./schema";
import { de } from "./de";
const copies: Record<string, SiteCopy> = { de };
export function getCopy(locale: string = "de"): SiteCopy {
  return copies[locale] ?? copies.de;
}
export function isLocale(value: string): value is keyof typeof copies {
  return value in copies;
}
export type { SiteCopy };
