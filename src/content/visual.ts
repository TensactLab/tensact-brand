import type { Rule } from "@/types/brand";

export const radii = [
  { size: 6, use: "Buttons" },
  { size: 8, use: "Rows and chips" },
  { size: 10, use: "Cards" },
  { size: 14, use: "Figures band" },
];
export const backgrounds: Rule[] = [
  { title: "Paper", text: "The default page background." },
  { title: "Deep Ink", text: "Dark sections and modals." },
  { title: "Project Tan", text: "Project surfaces." },
  { title: "Overlays", text: "No gradients, except a subtle darkening over imagery." },
];
export const imagery: Rule[] = [
  { title: "Photography", text: "Greyscale photographs of real people. No generic stock." },
  { title: "Illustration", text: "Only where it explains something. No decoration." },
];
export const layoutRules: Rule[] = [
  { title: "Content width", text: "1120px maximum" },
  { title: "Section spacing", text: "About 64px to 128px on desktop" },
  { title: "Dividers", text: "1px in the Line colour" },
  { title: "Shadow", text: "0 16px 40px rgba(16,17,16,.1), figures band only" },
  { title: "Motion", text: "Fade and rise, 0.5s, cubic-bezier(0.2, 0.7, 0.2, 1)" },
  { title: "Avatars", text: "Rounded squares" },
];
