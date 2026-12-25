import { colours, groupOrder } from "@/content/colours";
import { ColourSwatch } from "./ColourSwatch";

export function ColourPalette() {
  return (
    <>
      {groupOrder.map((group) => (
        <div key={group} className="palette-group">
          <p className="label">{group}</p>
          <div className="grid grid--2">
            {colours.filter((c) => c.group === group).map((c) => <ColourSwatch key={c.id} colour={c} />)}
          </div>
        </div>
      ))}
    </>
  );
}
