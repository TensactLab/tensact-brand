import { DocumentationLayout } from "@/components/layout/DocumentationLayout";
import { Section } from "@/components/layout/Section";
import { Pending } from "@/components/brand/Blocks";
import { pageMetadata } from "@/config/metadata";
import { subBrandStatus } from "@/content/subBrands";
import { getPage } from "@/lib/navigation";

const href = "/brand/sub-brands";
export const metadata = pageMetadata(href);

export default function SubBrandsPage() {
  return (
    <DocumentationLayout href={href}>
      {getPage(href).sections.map((s) => (
        <Section key={s.id} page={href} id={s.id}>
          <Pending>{subBrandStatus[s.id]}</Pending>
        </Section>
      ))}
    </DocumentationLayout>
  );
}
