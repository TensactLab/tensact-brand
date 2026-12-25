import { DocumentationLayout } from "@/components/layout/DocumentationLayout";
import { Section } from "@/components/layout/Section";
import { AssetLibrary } from "@/components/brand/AssetLibrary";
import { DownloadButton } from "@/components/ui/DownloadButton";
import { pageMetadata } from "@/config/metadata";
import { site } from "@/config/site";

const href = "/brand/downloads";
export const metadata = pageMetadata(href);

export default function DownloadsPage() {
  return (
    <DocumentationLayout href={href}>
      <Section page={href} id="bundle" intro="Logos in SVG and PNG, the original files and the colour tokens, in one ZIP.">
        <p className="actions">
          <DownloadButton href={site.bundle} label="Download all assets" />
          <DownloadButton href={site.logoPack} label="Logo pack" variant="secondary" />
        </p>
      </Section>
      <Section page={href} id="library"><AssetLibrary /></Section>
    </DocumentationLayout>
  );
}
