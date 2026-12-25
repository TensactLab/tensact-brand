import type { LogoVariant } from "@/content/logo";
import { cx } from "@/lib/utils";

export function LogoShowcase({ variant, size = "wide" }: { variant: LogoVariant; size?: "wide" | "mark" }) {
  return (
    <figure className="showcase">
      <div className={cx("showcase__stage", `surface--${variant.surface}`)}>
        <img src={variant.src} alt={`Tensact Lab, ${variant.label}`} className={`logo-${size}`} />
      </div>
      <figcaption className="meta">{variant.label}</figcaption>
    </figure>
  );
}
