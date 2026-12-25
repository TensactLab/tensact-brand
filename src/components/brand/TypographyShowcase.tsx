import { scale } from "@/content/typography";
import { Badge } from "@/components/ui/Badge";

export function TypographyShowcase() {
  return (
    <div>
      {scale.map((t) => (
        <article key={t.name} className="specimen">
          <p className="label">{t.name} {t.proposed && <Badge>Proposed</Badge>}</p>
          <p className={t.className}>{t.sample}</p>
          <p className="meta">Size {t.size} · Weight {t.weight} · Tracking {t.tracking} · Line height {t.lineHeight}</p>
        </article>
      ))}
    </div>
  );
}
