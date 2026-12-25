import { DocumentationLayout } from "@/components/layout/DocumentationLayout";
import { Section } from "@/components/layout/Section";
import { Pending } from "@/components/brand/Blocks";
import { RequestTemplate } from "@/components/brand/RequestTemplate";
import { Accordion } from "@/components/ui/Accordion";
import { pageMetadata } from "@/config/metadata";
import { site } from "@/config/site";
import { misuseTemplate, permissionTemplate } from "@/content/contact";

const href = "/brand/contact";
export const metadata = pageMetadata(href);

export default function ContactPage() {
  return (
    <DocumentationLayout href={href}>
      <Section page={href} id="enquiries">
        {site.contactEmail
          ? <p>Write to <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.</p>
          : <Pending>An official contact address has not been provided. Use your existing Tensact Lab contact.</Pending>}
      </Section>
      <Section page={href} id="permission" intro="Ask before any use that suggests endorsement or partnership, or changes a logo.">
        <RequestTemplate template={permissionTemplate} label="permission request" />
      </Section>
      <Section page={href} id="terms">
        <Accordion title="Status of the terms of use">
          <Pending>Official terms of use and licensing for brand assets have not been approved. Nothing on this site grants a licence.</Pending>
        </Accordion>
      </Section>
      <Section page={href} id="misuse" intro="Tell us if the name or mark is used to mislead.">
        <RequestTemplate template={misuseTemplate} label="misuse report" />
      </Section>
    </DocumentationLayout>
  );
}
