export interface PageSection { id: string; title: string; keywords?: string }
export interface DocPage {
  href: string;
  title: string;
  /** Muted part shown after the title. */
  accent: string;
  summary: string;
  sections: PageSection[];
}
export interface NavGroup { label: string; pages: DocPage[] }
