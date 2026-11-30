import type { DateStyle } from "../types";

/** cal BP as "39,500 years ago" (Palaeolithic) or "2701 BC" / "AD 1290". There is no year 0. */
export function yearLabel(bp: number, style: DateStyle): string {
  if (style === "bp")
    return `${Math.round(bp).toLocaleString("en-GB")} years ago`;
  const ad = Math.round(1950 - bp);
  return ad > 0 ? `AD ${ad}` : `${1 - ad} BC`;
}
