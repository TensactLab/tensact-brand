import type { Colour } from "@/types/brand";

export const colours: Colour[] = [
  { id: "paper", name: "Paper", value: "#F2EFE9", usage: "Main background", group: "Background", cmyk: null },
  { id: "ink", name: "Ink", value: "#101110", usage: "Main text and primary buttons", group: "Primary", cmyk: null },
  { id: "deep-ink", name: "Deep Ink", value: "#121311", usage: "Dark sections and modals", group: "Dark surface", cmyk: null },
  { id: "card", name: "Card", value: "#FBFAF6", usage: "Cards and content surfaces", group: "Background", cmyk: null },
  { id: "secondary", name: "Secondary", value: "#4A4D49", usage: "Supporting text", group: "Secondary", cmyk: null },
  { id: "muted", name: "Muted", value: "#92958F", usage: "Quiet and disabled text", group: "Secondary", cmyk: null },
  { id: "soft-fill", name: "Soft Fill", value: "rgba(16,17,16,.08)", usage: "Chips and logo tiles", group: "Neutral", cmyk: null },
  { id: "line", name: "Line", value: "rgba(16,17,16,.20)", usage: "Dividers", group: "Neutral", cmyk: null },
  { id: "project-tan", name: "Project Tan", value: "#E6E2D7", usage: "Project surfaces", group: "Neutral", cmyk: null },
  { id: "project-tan-hover", name: "Project Tan Hover", value: "#DDD8CA", usage: "Project hover", group: "Neutral", cmyk: null },
  { id: "hover-ink", name: "Hover Ink", value: "#242624", usage: "Button hover", group: "Primary", cmyk: null },
  { id: "accent-lime", name: "Accent Lime", value: "#C6F36B", usage: "Restrained accent", group: "Accent", cmyk: null },
];

export const groupOrder: Colour["group"][] = ["Primary", "Secondary", "Neutral", "Accent", "Background", "Dark surface"];

export const combinations = [
  { fg: "#101110", bg: "#F2EFE9", name: "Ink on Paper" },
  { fg: "#4A4D49", bg: "#F2EFE9", name: "Secondary on Paper" },
  { fg: "#101110", bg: "#FBFAF6", name: "Ink on Card" },
  { fg: "#101110", bg: "#E6E2D7", name: "Ink on Project Tan" },
  { fg: "#F2EFE9", bg: "#121311", name: "Paper on Deep Ink" },
  { fg: "#F2EFE9", bg: "#242624", name: "Paper on Hover Ink" },
  { fg: "#101110", bg: "#C6F36B", name: "Ink on Accent Lime" },
];

export const colourMisuse = [
  { label: "Lime text on Paper", style: { background: "#F2EFE9", color: "#C6F36B" } },
  { label: "Muted body text", style: { background: "#F2EFE9", color: "#92958F" } },
  { label: "Lime as a large field", style: { background: "#C6F36B", color: "#101110" } },
  { label: "Decorative gradient", style: { background: "linear-gradient(90deg,#C6F36B,#121311)", color: "#F2EFE9" } },
];
