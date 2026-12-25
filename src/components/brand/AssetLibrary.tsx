"use client";

import { useState } from "react";
import { assetsByCategory } from "@/lib/assets";
import { AssetCard } from "./AssetCard";

export function AssetLibrary() {
  const [filter, setFilter] = useState<string>("All");
  const shown = assetsByCategory.filter((g) => filter === "All" || g.category === filter);
  return (
    <>
      <div className="filters" role="group" aria-label="Filter by category">
        {["All", ...assetsByCategory.map((g) => g.category)].map((name) => (
          <button key={name} type="button" className="filter" aria-pressed={filter === name} onClick={() => setFilter(name)}>
            {name}
          </button>
        ))}
      </div>
      {shown.map((group) => (
        <div key={group.category} className="asset-group">
          <p className="label">{group.category}</p>
          {group.items.length ? (
            <div className="grid grid--2">
              {group.items.map((a) => <AssetCard key={a.id} asset={a} />)}
            </div>
          ) : (
            <p className="empty">No approved files yet.</p>
          )}
        </div>
      ))}
    </>
  );
}
