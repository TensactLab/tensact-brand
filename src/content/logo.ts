import type { Rule, Surface } from "@/types/brand";

const base = "/images/brand/logos/tensact-";

export interface LogoVariant { label: string; src: string; surface: Surface }

export const logoSources = {
  horizontal: `${base}logo-horizontal.svg`,
  horizontalPaper: `${base}logo-horizontal-paper.svg`,
  wordmark: `${base}wordmark.svg`,
  wordmarkPaper: `${base}wordmark-paper.svg`,
  mark: `${base}logomark.svg`,
  markPaper: `${base}logomark-paper.svg`,
  markWhite: `${base}logomark-white.svg`,
};

export const primaryVariants: LogoVariant[] = [
  { label: "Ink on Paper (preferred)", src: logoSources.horizontal, surface: "paper" },
  { label: "Ink on Card", src: logoSources.horizontal, surface: "card" },
  { label: "Paper on Deep Ink", src: logoSources.horizontalPaper, surface: "deep" },
  { label: "Paper on Ink", src: logoSources.horizontalPaper, surface: "ink" },
];
export const wordmarkVariants: LogoVariant[] = [
  { label: "Ink on Paper", src: logoSources.wordmark, surface: "paper" },
  { label: "Paper on Deep Ink", src: logoSources.wordmarkPaper, surface: "deep" },
];
export const markVariants: LogoVariant[] = [
  { label: "Ink on Paper", src: logoSources.mark, surface: "paper" },
  { label: "Paper on Deep Ink", src: logoSources.markPaper, surface: "deep" },
  { label: "White, as supplied", src: logoSources.markWhite, surface: "ink" },
];
export const compatibility: LogoVariant[] = [
  { label: "Paper", src: logoSources.horizontal, surface: "paper" },
  { label: "Card", src: logoSources.horizontal, surface: "card" },
  { label: "Project Tan", src: logoSources.horizontal, surface: "tan" },
  { label: "Accent Lime (sparingly)", src: logoSources.horizontal, surface: "lime" },
  { label: "Ink", src: logoSources.horizontalPaper, surface: "ink" },
  { label: "Deep Ink", src: logoSources.horizontalPaper, surface: "deep" },
];

export const elements: Rule[] = [
  { title: "Logomark", text: "A faceted cube." },
  { title: "Wordmark", text: "The name Tensact Lab, supplied as drawn artwork." },
  { title: "Lockup", text: "Mark on the left, wordmark on the right. Keep the supplied spacing." },
];

export const restrictions = [
  { id: "rotate", label: "Do not rotate." },
  { id: "recolour", label: "Do not recolour." },
  { id: "stretch", label: "Do not change proportions." },
  { id: "shadow", label: "Do not add shadows." },
  { id: "outline", label: "Do not add outlines or effects." },
  { id: "rearrange", label: "Do not rearrange the lockup." },
  { id: "contrast", label: "Do not place on low contrast." },
  { id: "crop", label: "Do not crop." },
] as const;

export const sizeSteps = [240, 160, 120, 96];
