import { CopyButton } from "@/components/ui/CopyButton";
import { toRgbString } from "@/lib/utils";
import type { Colour } from "@/types/brand";

export function ColourSwatch({ colour }: { colour: Colour }) {
  const isHex = colour.value.startsWith("#");
  const rows = [
    ...(isHex ? [["HEX", colour.value]] : []),
    [isHex ? "RGB" : "RGBA", toRgbString(colour.value)],
  ];
  return (
    <article className="swatch">
      <div className="swatch__chip" style={{ background: colour.value }} />
      <div className="swatch__body">
        <h3 className="h3">{colour.name}</h3>
        <p className="meta">{colour.usage}</p>
        <dl>
          {rows.map(([format, value]) => (
            <div key={format} className="swatch__row">
              <dt>{format}</dt>
              <dd>{value}</dd>
              <CopyButton value={value} label={`${colour.name} ${format}`} />
            </div>
          ))}
          <div className="swatch__row">
            <dt>CMYK</dt>
            <dd>{colour.cmyk ?? "Pending"}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
