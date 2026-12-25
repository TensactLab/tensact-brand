import Link from "next/link";
import { DocumentationLayout } from "@/components/layout/DocumentationLayout";
import { Section } from "@/components/layout/Section";
import { Pending, RuleGrid } from "@/components/brand/Blocks";
import { LogoGrid } from "@/components/brand/LogoGrid";
import { ClearSpace, Placement, Restrictions, SizeLadder } from "@/components/brand/LogoRules";
import { AssetCard } from "@/components/brand/AssetCard";
import { DownloadButton } from "@/components/ui/DownloadButton";
import { pageMetadata } from "@/config/metadata";
import { site } from "@/config/site";
import { compatibility, elements, logoSources, markVariants, primaryVariants, wordmarkVariants } from "@/content/logo";
import { availableAssets } from "@/lib/assets";

const href = "/brand/logo";
export const metadata = pageMetadata(href);

export default function LogoPage() {
  const logoAssets = availableAssets.filter((a) => a.category === "Logo" || a.category === "Brand marks");
  return (
    <DocumentationLayout href={href}>
      <Section page={href} id="elements"><RuleGrid items={elements} /></Section>
      <Section page={href} id="primary" intro="Use Ink on light backgrounds and Paper on dark. Ink and Paper versions are also the monochrome versions.">
        <LogoGrid variants={primaryVariants} />
      </Section>
      <Section page={href} id="vertical">
        <Pending>No vertical lockup was supplied. Do not build one by stacking the mark and wordmark.</Pending>
      </Section>
      <Section page={href} id="wordmark" intro="Use where the mark already appears nearby, or space is short in height.">
        <LogoGrid variants={wordmarkVariants} />
        <Pending label="To confirm">The brand specification sets the wordmark in Geist Mono 500. The supplied artwork uses a different drawn letterform. The artwork is shown unchanged.</Pending>
      </Section>
      <Section page={href} id="logomark" intro="Use for avatars, icons and places where the name is already present.">
        <LogoGrid variants={markVariants} size="mark" />
      </Section>
      <Section page={href} id="clear-space" intro="Keep one quarter of the cube’s width clear on every side.">
        <div className="grid grid--2">
          <ClearSpace src={logoSources.horizontal} kind="lockup" />
          <ClearSpace src={logoSources.mark} kind="mark" />
        </div>
      </Section>
      <Section page={href} id="minimum-size" intro="These sizes show how the logo holds up as it gets smaller.">
        <SizeLadder />
        <Pending>No official minimum size has been approved.</Pending>
      </Section>
      <Section page={href} id="placement" intro="Align to the layout margin and keep the clear space.">
        <Placement />
        <Pending label="Proposed">These placements are suggestions until approved.</Pending>
      </Section>
      <Section page={href} id="backgrounds"><LogoGrid variants={compatibility} /></Section>
      <Section page={href} id="restrictions" intro="Preserve the geometry, proportions and colour of the supplied files."><Restrictions /></Section>
      <Section page={href} id="downloads">
        <p className="actions">
          <DownloadButton href={site.logoPack} label="Download logo pack" />
          <Link href="/brand/downloads">View all downloads</Link>
        </p>
        <div className="grid grid--2">{logoAssets.map((a) => <AssetCard key={a.id} asset={a} />)}</div>
      </Section>
    </DocumentationLayout>
  );
}
