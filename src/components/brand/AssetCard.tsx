import { Download } from "lucide-react";
import type { Asset } from "@/types/assets";

export function AssetCard({ asset }: { asset: Asset }) {
  return (
    <article className="asset">
      <div className={`asset__preview surface--${asset.previewSurface}`}>
        {asset.preview ? (
          <img src={asset.preview} alt={`Preview of ${asset.name}`} loading="lazy" />
        ) : (
          <span className="h3">{asset.files.map((f) => f.format).join(" · ")}</span>
        )}
      </div>
      <div className="asset__body">
        <h3 className="h3">{asset.name}</h3>
        <p className="meta">{asset.description}</p>
        {asset.note && <p className="meta asset__note">{asset.note}</p>}
        <div className="asset__files">
          {asset.files.map((f) => (
            <a key={f.path} href={f.path} download className="button button--secondary" aria-label={`Download ${asset.name}, ${f.label ?? ""} ${f.format}`}>
              <Download size={13} aria-hidden="true" />
              {f.label ? `${f.label} ${f.format}` : f.format}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
