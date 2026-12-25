import { CopyButton } from "@/components/ui/CopyButton";
import { Button } from "@/components/ui/Button";
import { site } from "@/config/site";

/** Offers a copyable message, plus a mail link once an official address is configured. */
export function RequestTemplate({ template, label }: { template: string; label: string }) {
  const [subjectLine, ...body] = template.split("\n");
  const mailto = site.contactEmail &&
    `mailto:${site.contactEmail}?subject=${encodeURIComponent(subjectLine.replace("Subject: ", ""))}&body=${encodeURIComponent(body.join("\n").trim())}`;
  return (
    <div className="template">
      <pre>{template}</pre>
      <div className="actions">
        <CopyButton value={template} label={label} />
        {mailto && <Button href={mailto}>Write email</Button>}
      </div>
    </div>
  );
}
