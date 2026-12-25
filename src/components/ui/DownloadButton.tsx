import { Download } from "lucide-react";
import { Button } from "./Button";

export function DownloadButton({ href, label, variant }: { href: string; label: string; variant?: "primary" | "secondary" }) {
  return (
    <Button href={href} variant={variant} download>
      <Download size={15} aria-hidden="true" />
      {label}
    </Button>
  );
}
