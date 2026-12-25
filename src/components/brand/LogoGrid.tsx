import type { LogoVariant } from "@/content/logo";
import { LogoShowcase } from "./LogoShowcase";

export function LogoGrid({ variants, size }: { variants: LogoVariant[]; size?: "wide" | "mark" }) {
  return (
    <div className="grid grid--2">
      {variants.map((v) => <LogoShowcase key={v.label} variant={v} size={size} />)}
    </div>
  );
}
