import { DocumentationLayout } from "@/components/layout/DocumentationLayout";
import { Section } from "@/components/layout/Section";
import { Pending } from "@/components/brand/Blocks";
import { ColourPalette } from "@/components/brand/ColourPalette";
import { Combinations, ContrastMatrix } from "@/components/brand/Contrast";
import { AssetCard } from "@/components/brand/AssetCard";
import { pageMetadata } from "@/config/metadata";
import { colourMisuse } from "@/content/colours";
import { availableAssets } from "@/lib/assets";

const href = "/brand/colour";
export const metadata = pageMetadata(href);

export default function ColourPage() {
  return (
    <DocumentationLayout href={href}>
      <Section page={href} id="palette" intro="Use these exact values. Add no colours without approval."><ColourPalette /></Section>
      <Section page={href} id="ramps">
        <Pending>No tint or shade ramps are approved. Use the palette values as listed.</Pending>
      </Section>
      <Section page={href} id="dark">
        <div className="dark-sample">
          <p className="h2">Paper for primary text.</p>
          <p className="dark-sample__secondary">Secondary text uses Paper at 72% opacity.</p>
          <span className="dark-sample__accent">Lime, sparingly</span>
        </div>
      </Section>
      <Section page={href} id="accessibility" intro="Approved combinations with measured WCAG contrast.">
        <Combinations />
        <Pending label="Note">Muted is for quiet or disabled text only. It does not pass contrast for body copy on Paper.</Pending>
      </Section>
      <Section page={href} id="matrix"><ContrastMatrix /></Section>
      <Section page={href} id="misuse" intro="Each example below is wrong.">
        <div className="grid grid--2">
          {colourMisuse.map((m) => <div key={m.label} className="pair" style={m.style}><p>{m.label}</p></div>)}
        </div>
      </Section>
      <Section page={href} id="downloads">
        <div className="grid grid--2">
          {availableAssets.filter((a) => a.id === "colour-tokens").map((a) => <AssetCard key={a.id} asset={a} />)}
        </div>
      </Section>
    </DocumentationLayout>
  );
}
