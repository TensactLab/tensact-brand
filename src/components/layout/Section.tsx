import type { ReactNode } from "react";
import { getPage } from "@/lib/navigation";
import { Reveal } from "@/components/motion/Reveal";

/** A titled block. The title comes from the navigation content, so it matches search and the page list. */
export function Section({ page, id, intro, children }: { page: string; id: string; intro?: string; children?: ReactNode }) {
  const section = getPage(page).sections.find((s) => s.id === id);
  if (!section) throw new Error(`Unknown section ${page}#${id}`);
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <Reveal>
        <h2 className="h2" id={`${id}-title`}>{section.title}</h2>
        {intro && <p className="section__intro">{intro}</p>}
        {children}
      </Reveal>
    </section>
  );
}
