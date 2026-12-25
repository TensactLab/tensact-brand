import type { Rule } from "@/types/brand";

export const positioning = "An independent organization working from research through to products, platforms and ventures.";
export const philosophy = "We publish research and open-source software and let the work speak.";

export const personality: Rule[] = [
  { title: "Serious", text: "A research and technology organization, in tone and appearance." },
  { title: "Independent", text: "We describe our own work in our own terms." },
  { title: "Open", text: "We publish research and open-source software." },
  { title: "Measured", text: "Short sentences. Restrained design." },
];

export const guidelines: Rule[] = [
  { title: "Lead with the work", text: "Describe the research, software or result before the organization." },
  { title: "Show the evidence", text: "Link to the publication, repository or data behind a statement." },
  { title: "State the stage", text: "Say whether something is research, a validated idea, a product or a platform." },
  { title: "Keep money out", text: "Make no investment or financial claims." },
];

export const writing: Array<{ use: string; avoid: string }> = [
  { use: "We publish research and open-source software.", avoid: "We are revolutionizing the future of technology." },
  { use: "This prototype is in engineering validation.", avoid: "Our game-changing solution is almost here." },
  { use: "Read the method and results.", avoid: "Unlock unprecedented breakthroughs today." },
];

export const avoid = ["Marketing hype", "Exaggerated claims", "Generic startup language", "Unsubstantiated achievements", "Investment or financial claims", "Artificially promotional messaging"];
