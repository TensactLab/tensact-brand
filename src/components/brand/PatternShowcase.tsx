import { site } from "@/config/site";
import { Pending } from "./Blocks";

export function PatternShowcase() {
  if (!site.wavePattern) {
    return (
      <Pending>
        The official pattern-waves.svg was not in the supplied archive. No substitute has been drawn.
        It will appear here and in page headers once added.
      </Pending>
    );
  }
  return (
    <div className="grid grid--2">
      <div className="pattern surface--paper" style={{ backgroundImage: `url(${site.wavePattern})` }} />
      <div className="pattern surface--deep" style={{ backgroundImage: `url(${site.wavePattern})` }} />
    </div>
  );
}
