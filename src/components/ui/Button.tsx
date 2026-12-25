import type { ReactNode } from "react";
import { cx } from "@/lib/utils";

interface Props { href: string; children: ReactNode; variant?: "primary" | "secondary"; download?: boolean }

export function Button({ href, children, variant = "primary", download }: Props) {
  return (
    <a href={href} download={download} className={cx("button", `button--${variant}`)}>
      {children}
    </a>
  );
}
