import type { Metadata } from "next";
import { site } from "./site";
import { getPage } from "@/lib/navigation";

export function pageMetadata(href: string): Metadata {
  const page = getPage(href);
  const title = `${page.title} | ${site.title}`;
  return {
    title,
    description: page.summary,
    alternates: { canonical: href },
    openGraph: {
      title,
      description: page.summary,
      url: href,
      siteName: site.title,
      type: "website",
      images: ["/images/previews/og.png"],
    },
  };
}
