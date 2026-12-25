import type { ReactNode } from "react";

/** CSS entrance for above-the-fold content, so it shows without waiting for JavaScript. */
export function FadeIn({ children }: { children: ReactNode }) {
  return <div className="fade-in">{children}</div>;
}
