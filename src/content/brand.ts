import type { Rule } from "@/types/brand";

export const intro = {
  lede: "How to present Tensact Lab: its name, mark, colour, type and voice.",
  statement: [
    "These guidelines are for researchers, contributors, developers, designers, partners, media and collaborators.",
    "Use the supplied files. Do not redraw them. Where a rule is marked Pending, ask before deciding it yourself.",
  ],
  oneLine: "Tensact Lab is an independent research and technology development organization.",
  overview: "We explore emerging technologies, conduct research, validate ideas, engineer solutions, and develop technology products and platforms. We work with researchers, engineers, contributors and external collaborators.",
};

export const approach = ["Research", "Ideas", "Engineering validation", "Products", "Platforms", "Ventures"];

export const principles: Rule[] = [
  { title: "Plain", text: "Say what the thing is. Use ordinary words." },
  { title: "Precise", text: "State what is known. Name what is not." },
  { title: "Calm", text: "No hype. Let the work speak." },
];
