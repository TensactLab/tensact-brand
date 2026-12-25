import type { Asset, AssetCategory, AssetFile } from "@/types/assets";

export const categories: AssetCategory[] = ["Logo", "Brand marks", "Patterns", "Icons", "Illustrations", "Social media", "Presentation", "Documentation"];

const derived = "Derived from the supplied artwork by changing the fill to Paper. Pending approval.";

const logoFiles = (name: string, original?: string): AssetFile[] => [
  { format: "SVG", path: `/assets/logos/svg/${name}.svg` },
  { format: "PNG", path: `/assets/logos/png/${name}.png` },
  ...(original ? [{ format: "SVG" as const, path: `/assets/logos/original/${original}`, label: "Original" }] : []),
];

const logo = (id: string, name: string, category: AssetCategory, description: string, deep: boolean, original?: string, note?: string): Asset => ({
  id, name, category, description,
  files: logoFiles(id, original),
  preview: `/images/brand/logos/${id}.svg`,
  previewSurface: deep ? "deep" : "paper",
  available: true,
  note,
});

export const assets: Asset[] = [
  logo("tensact-logo-horizontal", "Primary logo", "Logo", "Horizontal lockup for light backgrounds.", false, "15_20261225_013941_0000.svg"),
  logo("tensact-logo-horizontal-paper", "Primary logo, Paper", "Logo", "Horizontal lockup for dark backgrounds.", true, undefined, derived),
  logo("tensact-wordmark", "Wordmark", "Logo", "The name alone, for light backgrounds.", false, "16_20261225_013941_0001.svg"),
  logo("tensact-wordmark-paper", "Wordmark, Paper", "Logo", "The name alone, for dark backgrounds.", true, undefined, derived),
  logo("tensact-logomark", "Logomark", "Brand marks", "The faceted cube for light backgrounds.", false, "17_20261225_013941_0002.svg"),
  logo("tensact-logomark-paper", "Logomark, Paper", "Brand marks", "The faceted cube in Paper.", true, undefined, derived),
  logo("tensact-logomark-white", "Logomark, White", "Brand marks", "The white cube as supplied.", true, "18_20261225_013941_0003.svg"),
  {
    id: "colour-tokens", name: "Colour tokens", category: "Documentation",
    description: "The approved palette for code and design tools.",
    files: [
      { format: "CSS", path: "/assets/documentation/tensact-colours.css" },
      { format: "JSON", path: "/assets/documentation/tensact-colours.json" },
    ],
    preview: null, previewSurface: "paper", available: true,
  },
];
