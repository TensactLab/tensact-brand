export interface Colour {
  id: string;
  name: string;
  value: string;
  usage: string;
  group: "Primary" | "Secondary" | "Neutral" | "Accent" | "Background" | "Dark surface";
  /** null until an official CMYK value is approved. */
  cmyk: string | null;
}
export interface Rule { title: string; text: string }
export interface TypeStyle {
  name: string;
  className: string;
  sample: string;
  size: string;
  weight: string;
  tracking: string;
  lineHeight: string;
  proposed?: boolean;
}
export type Surface = "paper" | "card" | "ink" | "deep" | "tan" | "lime";
