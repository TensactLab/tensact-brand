export type MockupKind = "website" | "publication" | "documentation" | "social" | "slides" | "document" | "announcement" | "certificate" | "partnership";

export const applications: Array<{ kind: MockupKind; note: string }> = [
  { kind: "website", note: "Paper background, one title, one primary button." },
  { kind: "publication", note: "A quiet cover. Title first, mark small." },
  { kind: "documentation", note: "Sidebar, clear hierarchy, code on a dark surface." },
  { kind: "social", note: "Square post. One statement, one mark." },
  { kind: "slides", note: "Dark title slide with the Paper logo." },
  { kind: "document", note: "Letterhead with the logo at the top left." },
  { kind: "announcement", note: "Plain headline, date and short summary." },
  { kind: "certificate", note: "Centred, with generous space around the name." },
  { kind: "partnership", note: "Two marks, equal height, one divider." },
];
