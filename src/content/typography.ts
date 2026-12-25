import type { TypeStyle } from "@/types/brand";

export const weights = [
  { value: 400, name: "Regular", use: "Titles, body and lede." },
  { value: 500, name: "Medium", use: "Wordmark settings, buttons and emphasis." },
];

export const scale: TypeStyle[] = [
  { name: "H1, page title", className: "h1", sample: "Research first.", size: "clamp(30px, 5.4vw, 58px)", weight: "400", tracking: "-0.04em", lineHeight: "1.1" },
  { name: "H2, section title", className: "h2", sample: "Engineering validation.", size: "25px to 38px", weight: "400", tracking: "-0.04em", lineHeight: "1.1" },
  { name: "H3", className: "h3", sample: "Method and results", size: "18px", weight: "500", tracking: "-0.02em", lineHeight: "1.35", proposed: true },
  { name: "Lede", className: "lede", sample: "We publish research and open-source software.", size: "15px to 16px", weight: "400", tracking: "0", lineHeight: "1.65" },
  { name: "Body", className: "body-text", sample: "Short, precise sentences. State what is known and name what is not.", size: "15px", weight: "400", tracking: "0", lineHeight: "1.65" },
  { name: "Label", className: "label", sample: "Research note", size: "11px", weight: "400", tracking: "0.14em, uppercase", lineHeight: "1.5" },
  { name: "Metadata", className: "meta", sample: "Version 1.0 · SVG · 12 KB", size: "11px to 13px", weight: "400", tracking: "0", lineHeight: "1.5" },
  { name: "Button", className: "button-sample", sample: "Download assets", size: "14px", weight: "500", tracking: "0", lineHeight: "1.2" },
];

export const spacingRules = [
  { label: "Title tracking", value: "-0.04em on H1 and H2" },
  { label: "Title line height", value: "1.1" },
  { label: "Body line height", value: "1.65" },
  { label: "Label tracking", value: "0.14em, uppercase" },
  { label: "Accent in titles", value: "Muted grey, never italic" },
  { label: "Links", value: "No decorative arrows" },
];

export const fallbackCss = `font-family: "Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace;`;
export const fontSource = "https://github.com/vercel/geist-font";
