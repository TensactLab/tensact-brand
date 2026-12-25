import { DocumentationLayout } from "@/components/layout/DocumentationLayout";
import { Section } from "@/components/layout/Section";
import { Pending, RuleGrid } from "@/components/brand/Blocks";
import { pageMetadata } from "@/config/metadata";
import { intro, principles } from "@/content/brand";
import { avoid, guidelines, personality, philosophy, positioning, writing } from "@/content/messaging";

const href = "/brand/messaging";
export const metadata = pageMetadata(href);

export default function MessagingPage() {
  return (
    <DocumentationLayout href={href}>
      <Section page={href} id="overview">
        <p>{intro.oneLine}</p>
        <p>{intro.overview}</p>
      </Section>
      <Section page={href} id="positioning">
        <p className="statement">{positioning}</p>
      </Section>
      <Section page={href} id="mission">
        <Pending>No mission or vision statement has been approved. Do not write one on the organization’s behalf.</Pending>
      </Section>
      <Section page={href} id="principles"><RuleGrid items={principles} /></Section>
      <Section page={href} id="personality"><RuleGrid items={personality} /></Section>
      <Section page={href} id="voice" intro="Plain, precise, calm.">
        <p className="statement">{philosophy}</p>
      </Section>
      <Section page={href} id="messaging"><RuleGrid items={guidelines} /></Section>
      <Section page={href} id="writing" intro="Short, precise sentences. The avoid column shows what not to publish.">
        <div className="table-wrap">
          <table>
            <thead><tr><th scope="col">Write</th><th scope="col">Avoid</th></tr></thead>
            <tbody>
              {writing.map((w) => <tr key={w.use}><td>{w.use}</td><td className="is-fail">{w.avoid}</td></tr>)}
            </tbody>
          </table>
        </div>
        <ul className="chips">{avoid.map((a) => <li key={a}>{a}</li>)}</ul>
      </Section>
    </DocumentationLayout>
  );
}
