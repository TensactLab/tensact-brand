import Link from "next/link";
import { getNeighbours } from "@/lib/navigation";

export function PageNav({ href }: { href: string }) {
  const { previous, next } = getNeighbours(href);
  return (
    <nav className="page-nav" aria-label="Previous and next chapter">
      {previous && (
        <Link href={previous.href} className="page-nav__link">
          <span className="label">Previous chapter</span>
          <span>{previous.title}</span>
        </Link>
      )}
      {next && (
        <Link href={next.href} className="page-nav__link page-nav__link--next">
          <span className="label">Next chapter</span>
          <span>{next.title}</span>
        </Link>
      )}
    </nav>
  );
}
