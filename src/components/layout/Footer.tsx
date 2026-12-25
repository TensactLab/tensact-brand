import Link from "next/link";
import { site } from "@/config/site";
import { Divider } from "@/components/ui/Divider";

export function Footer() {
  return (
    <footer className="footer">
      <Divider />
      <p className="meta">
        {site.name} brand guidelines. <Link href="/brand/contact">Contact</Link> · <Link href="/brand/downloads">Downloads</Link>
      </p>
    </footer>
  );
}
