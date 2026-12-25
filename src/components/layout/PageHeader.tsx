import Link from "next/link";
import { site } from "@/config/site";
import { getGroupLabel } from "@/lib/navigation";
import type { DocPage } from "@/types/navigation";

export function PageHeader({ page, lede }: { page: DocPage; lede?: string }) {
  const waves = site.wavePattern ? { backgroundImage: `url(${site.wavePattern})` } : undefined;
  return (
    <header className="page-header" style={waves}>
      <nav aria-label="Breadcrumb">
        <ol className="breadcrumbs">
          <li><Link href="/brand">Guidelines</Link></li>
          <li>{getGroupLabel(page.href)}</li>
          <li aria-current="page">{page.title}</li>
        </ol>
      </nav>
      <h1 className="h1">
        {page.title}. <span className="accent">{page.accent}</span>
      </h1>
      <p className="lede">{lede ?? page.summary}</p>
    </header>
  );
}
