export type AssetCategory =
  | "Logo" | "Brand marks" | "Patterns" | "Icons" | "Illustrations"
  | "Social media" | "Presentation" | "Documentation";

export interface AssetFile { format: "SVG" | "PNG" | "CSS" | "JSON" | "ZIP" | "PDF"; path: string; label?: string }

export interface Asset {
  id: string;
  name: string;
  category: AssetCategory;
  description: string;
  files: AssetFile[];
  preview: string | null;
  previewSurface: "paper" | "deep";
  available: boolean;
  note?: string;
}
