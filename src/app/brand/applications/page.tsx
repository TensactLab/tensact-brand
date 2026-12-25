import { DocumentationLayout } from "@/components/layout/DocumentationLayout";
import { Section } from "@/components/layout/Section";
import { ApplicationShowcase } from "@/components/brand/ApplicationShowcase";
import { pageMetadata } from "@/config/metadata";
import { applications } from "@/content/applications";

const href = "/brand/applications";
export const metadata = pageMetadata(href);

export default function ApplicationsPage() {
  return (
    <DocumentationLayout href={href} lede="Demonstrations only. They are not approved templates.">
      {applications.map((a) => (
        <Section key={a.kind} page={href} id={a.kind}>
          <ApplicationShowcase kind={a.kind} note={a.note} />
        </Section>
      ))}
    </DocumentationLayout>
  );
}
