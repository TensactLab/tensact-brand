import { colours, combinations } from "@/content/colours";
import { contrast, contrastGrade } from "@/lib/utils";

export function Combinations() {
  return (
    <div className="grid grid--2">
      {combinations.map((c) => {
        const ratio = contrast(c.fg, c.bg);
        return (
          <div key={c.name} className="pair" style={{ background: c.bg, color: c.fg }}>
            <p className="h3">{c.name}</p>
            <p className="meta">{ratio.toFixed(2)}:1 · {contrastGrade(ratio)}</p>
          </div>
        );
      })}
    </div>
  );
}

export function ContrastMatrix() {
  const solid = colours.filter((c) => c.value.startsWith("#"));
  const backgrounds = solid.filter((c) => ["paper", "card", "project-tan", "ink", "deep-ink", "accent-lime"].includes(c.id));
  return (
    <div className="table-wrap" tabIndex={0} role="region" aria-label="Contrast matrix">
      <table>
        <thead>
          <tr>
            <th scope="col">Text / Background</th>
            {backgrounds.map((b) => <th key={b.id} scope="col">{b.name}</th>)}
          </tr>
        </thead>
        <tbody>
          {solid.map((fg) => (
            <tr key={fg.id}>
              <th scope="row">{fg.name}</th>
              {backgrounds.map((bg) => {
                const r = contrast(fg.value, bg.value);
                const grade = contrastGrade(r);
                return (
                  <td key={bg.id} className={grade === "Fail" ? "is-fail" : undefined}>
                    {r.toFixed(1)} {grade}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
