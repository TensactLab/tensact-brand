import { navigation } from "@/content/navigation";
import type { DocPage } from "@/types/navigation";

export const allPages: DocPage[] = navigation.flatMap((group) => group.pages);

export function getPage(href: string): DocPage {
  const page = allPages.find((p) => p.href === href);
  if (!page) throw new Error(`Unknown page: ${href}`);
  return page;
}

export const getGroupLabel = (href: string) =>
  navigation.find((g) => g.pages.some((p) => p.href === href))?.label ?? "Brand";

export function getNeighbours(href: string) {
  const i = allPages.findIndex((p) => p.href === href);
  return { previous: i > 0 ? allPages[i - 1] : null, next: i >= 0 ? allPages[i + 1] ?? null : null };
}

export interface SearchEntry { href: string; title: string; context: string; haystack: string }

export const searchIndex: SearchEntry[] = allPages.flatMap((page) => [
  { href: page.href, title: page.title, context: "Chapter", haystack: `${page.title} ${page.summary}`.toLowerCase() },
  ...page.sections.map((s) => ({
    href: `${page.href}#${s.id}`,
    title: s.title,
    context: page.title,
    haystack: `${s.title} ${page.title} ${s.keywords ?? ""}`.toLowerCase(),
  })),
]);

export function search(query: string, limit = 8) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return searchIndex.filter((e) => terms.every((t) => e.haystack.includes(t))).slice(0, limit);
}
