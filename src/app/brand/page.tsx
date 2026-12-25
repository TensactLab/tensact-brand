import Link from "next/link";
import { DocumentationLayout } from "@/components/layout/DocumentationLayout";
import { Section } from "@/components/layout/Section";
import { RuleGrid } from "@/components/brand/Blocks";
import { LogoGrid } from "@/components/brand/LogoGrid";
import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import { pageMetadata } from "@/config/metadata";
import { approach, intro, principles } from "@/content/brand";
import { colours } from "@/content/colours";
import { markVariants } from "@/content/logo";
import { weights } from "@/content/typography";
import { allPages } from "@/lib/navigation";
import { fileCount } from "@/lib/assets";

const href = "/brand";
export const metadata = pageMetadata(href);

export default function IntroductionPage() {
  const figures = [
    { value: allPages.length, label: "Chapters" },
    { value: colours.length, label: "Colour tokens" },
    { value: weights.length, label: "Type weights" },
    { value: fileCount, label: "Asset files" },
  ];
  return (
    <DocumentationLayout href={href} lede={intro.lede}>
      <LogoGrid variants={markVariants.slice(0, 2)} size="mark" />
      <dl className="figures">
        {figures.map((f) => (
          <div key={f.label}>
            <dt className="label">{f.label}</dt>
            <dd className="h2"><AnimatedCounter value={f.value} /></dd>
          </div>
        ))}
      </dl>
      <Section page={href} id="statement">
        {intro.statement.map((p) => <p key={p}>{p}</p>)}
      </Section>
      <Section page={href} id="one-line">
        <p className="statement">{intro.oneLine}</p>
        <p>{intro.overview}</p>
      </Section>
      <Section page={href} id="approach">
        <ol className="approach">
          {approach.map((step) => <li key={step}>{step}</li>)}
        </ol>
      </Section>
      <Section page={href} id="principles">
        <RuleGrid items={principles} />
      </Section>
      <Section page={href} id="chapters">
        <ul className="chapters">
          {allPages.slice(1).map((p) => (
            <li key={p.href}>
              <Link href={p.href}>
                <span className="h3">{p.title}</span>
                <span className="meta">{p.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </DocumentationLayout>
  );
}
