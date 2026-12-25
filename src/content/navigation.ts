import type { NavGroup, PageSection } from "@/types/navigation";

const s = (id: string, title: string, keywords?: string): PageSection => ({ id, title, keywords });

export const navigation: NavGroup[] = [
  {
    label: "Brand",
    pages: [
      { href: "/brand", title: "Introduction", accent: "Brand guidelines.",
        summary: "What these guidelines cover and how to use them.",
        sections: [s("statement", "Using these guidelines"), s("one-line", "Tensact Lab in one line"), s("approach", "Operating approach", "research ideas engineering validation products platforms ventures"), s("principles", "Brand principles"), s("chapters", "Chapters", "resources")] },
      { href: "/brand/messaging", title: "Brand & Messaging", accent: "Plain, precise, calm.",
        summary: "Positioning, voice and writing principles.",
        sections: [s("overview", "Brand overview"), s("positioning", "Positioning"), s("mission", "Mission and vision", "vision"), s("principles", "Core principles"), s("personality", "Brand personality"), s("voice", "Brand voice", "tone"), s("messaging", "Messaging guidelines"), s("writing", "Writing principles", "copy words avoid hype")] },
    ],
  },
  {
    label: "Identity",
    pages: [
      { href: "/brand/logo", title: "Logo", accent: "Faceted cube and name.",
        summary: "Variations, clear space, sizing and misuse.",
        sections: [s("elements", "Logo elements"), s("primary", "Primary logo", "horizontal dark light monochrome background"), s("vertical", "Vertical logo"), s("wordmark", "Wordmark", "logotype"), s("logomark", "Logomark", "cube mark icon"), s("clear-space", "Clear space"), s("minimum-size", "Minimum size"), s("placement", "Placement"), s("backgrounds", "Background compatibility"), s("restrictions", "Incorrect usage", "restrictions rotate recolour"), s("downloads", "Downloads", "svg png")] },
      { href: "/brand/colour", title: "Colour", accent: "Ink on paper.",
        summary: "Palette values, combinations and contrast.",
        sections: [s("palette", "Palette", "hex rgb cmyk paper ink lime tan copy color"), s("ramps", "Digital ramps"), s("dark", "Dark surfaces"), s("accessibility", "Accessibility", "contrast wcag"), s("matrix", "Contrast matrix"), s("misuse", "Misuse", "gradients"), s("downloads", "Downloads", "tokens css json")] },
      { href: "/brand/typography", title: "Typography", accent: "One family: Geist Mono.",
        summary: "Typeface, weights, type scale and spacing.",
        sections: [s("typeface", "Typeface", "font geist mono"), s("weights", "Weights", "400 500"), s("scale", "Type scale", "h1 h2 h3 body lede label metadata button"), s("rules", "Spacing rules", "tracking line height"), s("fallbacks", "System fallbacks"), s("resources", "Font resources", "download licence")] },
      { href: "/brand/visual-identity", title: "Visual identity", accent: "Monochrome and editorial.",
        summary: "Patterns, shapes, panels, imagery and layout.",
        sections: [s("waves", "Wave pattern"), s("graphics", "Shapes and elements", "radius shadow divider"), s("iconography", "Iconography", "icons"), s("isometric", "Isometric panels"), s("backgrounds", "Background treatments"), s("imagery", "Photography and illustration", "greyscale images"), s("layout", "Layout principles", "spacing width grid")] },
      { href: "/brand/applications", title: "Applications", accent: "The identity in use.",
        summary: "Demonstrations across nine formats.",
        sections: [s("website", "Website"), s("publication", "Research publication", "paper"), s("documentation", "Technical documentation"), s("social", "Social media"), s("slides", "Presentation slides"), s("document", "Official document", "letterhead"), s("announcement", "Announcement"), s("certificate", "Certificate"), s("partnership", "Partnership material")] },
      { href: "/brand/sub-brands", title: "Sub-brands", accent: "None approved yet.",
        summary: "Status of product and programme lockups.",
        sections: [s("roster", "Roster"), s("construction", "Construction"), s("clear-space", "Clear space"), s("restrictions", "Restrictions"), s("scope", "Scope"), s("downloads", "Downloads")] },
      { href: "/brand/partnerships", title: "Partnerships", accent: "Two names, one layout.",
        summary: "Co-branding, placement, spacing and announcements.",
        sections: [s("cobranding", "Co-branding"), s("placement", "Partner logo placement"), s("spacing", "Spacing"), s("hierarchy", "Logo hierarchy"), s("announcements", "Joint announcements"), s("materials", "Partnership materials")] },
    ],
  },
  {
    label: "Resources",
    pages: [
      { href: "/brand/downloads", title: "Downloads", accent: "Official files.",
        summary: "Every available asset in one place.",
        sections: [s("bundle", "Full bundle", "download all zip"), s("library", "Asset library", "logo patterns icons illustrations social presentation documentation")] },
      { href: "/brand/contact", title: "Contact", accent: "Enquiries and permissions.",
        summary: "Brand questions, permission requests and misuse reports.",
        sections: [s("enquiries", "Brand and media enquiries", "press"), s("permission", "Permission requests"), s("terms", "Terms of use", "licence legal"), s("misuse", "Report misuse")] },
    ],
  },
];
