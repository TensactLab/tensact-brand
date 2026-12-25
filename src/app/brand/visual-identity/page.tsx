import { Check, Copy, Download, Menu, Search, X } from "lucide-react";
import { DocumentationLayout } from "@/components/layout/DocumentationLayout";
import { Section } from "@/components/layout/Section";
import { Pending, RuleGrid } from "@/components/brand/Blocks";
import { PatternShowcase } from "@/components/brand/PatternShowcase";
import { pageMetadata } from "@/config/metadata";
import { backgrounds, imagery, layoutRules, radii } from "@/content/visual";

const href = "/brand/visual-identity";
export const metadata = pageMetadata(href);

export default function VisualIdentityPage() {
  return (
    <DocumentationLayout href={href}>
      <Section page={href} id="waves" intro="The wave pattern is the signature element, used on page headers, event sections and figures bands."><PatternShowcase /></Section>
      <Section page={href} id="graphics" intro="Rounded rectangles only. No pills or circles. One-pixel dividers. Only the figures band casts a shadow.">
        <div className="grid grid--4">
          {radii.map((r) => (
            <figure key={r.size} className="showcase">
              <div className="radius" style={{ borderRadius: r.size }} />
              <figcaption className="meta">{r.size}px · {r.use}</figcaption>
            </figure>
          ))}
        </div>
      </Section>
      <Section page={href} id="iconography" intro="This site uses Lucide line icons for interface actions only. They are not brand assets.">
        <ul className="icons">
          {[Search, Menu, X, Copy, Check, Download].map((Icon, i) => <li key={i}><Icon size={20} aria-hidden="true" /></li>)}
        </ul>
        <Pending>No official brand icon set was supplied.</Pending>
      </Section>
      <Section page={href} id="isometric" intro="Dark isometric panels mark focus areas.">
        <div className="iso" aria-label="Layout study of isometric panels" role="img"><span /><span /><span /></div>
        <Pending label="Layout study">This shows the idea in CSS. Official panel artwork has not been supplied.</Pending>
      </Section>
      <Section page={href} id="backgrounds"><RuleGrid items={backgrounds} /></Section>
      <Section page={href} id="imagery">
        <RuleGrid items={imagery} />
        <Pending>No approved photographs or illustrations were supplied.</Pending>
      </Section>
      <Section page={href} id="layout">
        <dl className="rules">{layoutRules.map((r) => <div key={r.title}><dt>{r.title}</dt><dd>{r.text}</dd></div>)}</dl>
      </Section>
    </DocumentationLayout>
  );
}
