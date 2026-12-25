import type { ReactNode } from "react";
import { getPage } from "@/lib/navigation";
import { FadeIn } from "@/components/motion/FadeIn";
import { PageHeader } from "./PageHeader";
import { PageNav } from "./PageNav";
import { TableOfContents } from "./TableOfContents";

/** Header, content, on-this-page list and chapter links for one documentation page. */
export function DocumentationLayout({ href, lede, children }: { href: string; lede?: string; children: ReactNode }) {
  const page = getPage(href);
  return (
    <div className="doc">
      <div className="doc__content">
        <FadeIn>
          <PageHeader page={page} lede={lede} />
        </FadeIn>
        <details className="toc-mobile">
          <summary>On this page</summary>
          <ul>
            {page.sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>)}
          </ul>
        </details>
        {children}
        <PageNav href={href} />
      </div>
      <TableOfContents sections={page.sections} />
    </div>
  );
}
