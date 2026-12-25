"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/content/navigation";

export function Navigation({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Chapters">
      {navigation.map((group) => (
        <div key={group.label} className="nav-group">
          <p className="label">{group.label}</p>
          <ul>
            {group.pages.map((page) => (
              <li key={page.href}>
                <Link href={page.href} className="nav-link" aria-current={pathname === page.href ? "page" : undefined} onClick={onNavigate}>
                  {page.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
