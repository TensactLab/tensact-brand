import { logoSources, restrictions, sizeSteps } from "@/content/logo";

/** Clear space equals one quarter of the cube's width, on every side. */
export function ClearSpace({ src, kind }: { src: string; kind: "lockup" | "mark" }) {
  return (
    <figure className="showcase">
      <div className="showcase__stage surface--card">
        <div className={`clear clear--${kind}`}>
          <img src={src} alt={`Clear space around the ${kind}`} />
        </div>
      </div>
      <figcaption className="meta">Dashed area: ¼ of the cube width</figcaption>
    </figure>
  );
}

export function SizeLadder() {
  return (
    <div className="ladder">
      {sizeSteps.map((w) => (
        <figure key={w}>
          <img src={logoSources.horizontal} alt={`Logo at ${w} pixels wide`} style={{ width: w }} />
          <figcaption className="meta">{w}px</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function Placement() {
  const spots = [
    { id: "tl", label: "Top left (preferred)" },
    { id: "bl", label: "Bottom left" },
    { id: "c", label: "Centred, for covers" },
  ];
  return (
    <div className="grid grid--3">
      {spots.map((s) => (
        <figure key={s.id} className="showcase">
          <div className={`frame frame--${s.id}`}>
            <img src={logoSources.horizontal} alt={s.label} />
          </div>
          <figcaption className="meta">{s.label}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function Restrictions() {
  return (
    <ul className="grid grid--2 plain">
      {restrictions.map((r) => (
        <li key={r.id} className="showcase">
          <div className="showcase__stage showcase__stage--wrong">
            {r.id === "rearrange" ? (
              <span className="stacked">
                <img src={logoSources.wordmark} alt="" />
                <img src={logoSources.mark} alt="" />
              </span>
            ) : (
              <img src={logoSources.horizontal} alt="" className={`wrong wrong--${r.id}`} />
            )}
          </div>
          <p className="meta"><strong>Wrong.</strong> {r.label}</p>
        </li>
      ))}
    </ul>
  );
}
