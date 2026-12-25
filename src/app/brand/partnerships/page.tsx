import { DocumentationLayout } from "@/components/layout/DocumentationLayout";
import { Section } from "@/components/layout/Section";
import { Pending } from "@/components/brand/Blocks";
import { ApplicationShowcase } from "@/components/brand/ApplicationShowcase";
import { pageMetadata } from "@/config/metadata";
import { partnershipRules } from "@/content/partnerships";
import { getPage } from "@/lib/navigation";

const href = "/brand/partnerships";
export const metadata = pageMetadata(href);

export default function PartnershipsPage() {
  return (
    <DocumentationLayout href={href}>
      <Pending label="Proposed">These partnership rules are a working proposal for approval. No partnerships are shown or implied.</Pending>
      {getPage(href).sections.map((s) => (
        <Section key={s.id} page={href} id={s.id}>
          <ul className="list">{partnershipRules[s.id].map((r) => <li key={r}>{r}</li>)}</ul>
          {s.id === "cobranding" && <ApplicationShowcase kind="partnership" note="The partner space is a placeholder." />}
          {s.id === "announcements" && <ApplicationShowcase kind="announcement" note="Placeholder text." />}
        </Section>
      ))}
    </DocumentationLayout>
  );
}
