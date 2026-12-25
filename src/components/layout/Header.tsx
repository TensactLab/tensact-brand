import Link from "next/link";
import { site } from "@/config/site";
import { Search } from "@/components/ui/Search";
import { DownloadButton } from "@/components/ui/DownloadButton";
import { MobileNavigation } from "./MobileNavigation";

export function Header() {
  return (
    <header className="header">
      <MobileNavigation />
      <Link href="/brand" className="header__brand" aria-label={`${site.title} home`}>
        <img src={site.logo} alt={site.name} width={152} height={28} />
        <span className="header__section">Brand guidelines</span>
      </Link>
      <div className="header__actions">
        <Search />
        <span className="header__download">
          <DownloadButton href={site.bundle} label="Download assets" />
        </span>
      </div>
    </header>
  );
}
