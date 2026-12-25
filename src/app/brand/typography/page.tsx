import { DocumentationLayout } from "@/components/layout/DocumentationLayout";
import { Section } from "@/components/layout/Section";
import { TypographyShowcase } from "@/components/brand/TypographyShowcase";
import { CopyButton } from "@/components/ui/CopyButton";
import { pageMetadata } from "@/config/metadata";
import { fallbackCss, fontSource, spacingRules, weights } from "@/content/typography";

const href = "/brand/typography";
export const metadata = pageMetadata(href);

export default function TypographyPage() {
  return (
    <DocumentationLayout href={href}>
      <Section page={href} id="typeface" intro="Geist Mono is used for everything.">
        <div className="typeface">
          <p className="typeface__aa">Aa</p>
          <p>ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789 .,:;!?&amp;()[]{"{}"}</p>
        </div>
      </Section>
      <Section page={href} id="weights">
        <div className="grid grid--2">
          {weights.map((w) => (
            <div key={w.value} className="card">
              <p className="typeface__aa" style={{ fontWeight: w.value }}>Aa</p>
              <h3 className="h3">{w.name} {w.value}</h3>
              <p className="meta">{w.use}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section page={href} id="scale"><TypographyShowcase /></Section>
      <Section page={href} id="rules">
        <dl className="rules">
          {spacingRules.map((r) => <div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}
        </dl>
      </Section>
      <Section page={href} id="fallbacks">
        <div className="code"><code>{fallbackCss}</code><CopyButton value={fallbackCss} label="font stack" /></div>
      </Section>
      <Section page={href} id="resources">
        <p>The website loads Geist Mono through next/font. For design tools, get the font files from the <a href={fontSource}>official Geist repository</a> and follow the licence published there.</p>
      </Section>
    </DocumentationLayout>
  );
}
