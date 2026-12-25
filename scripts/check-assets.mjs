// Fails the build if the registry or site config points at a file that does not exist.
// Imports the TypeScript sources directly (Node 22.18 or newer).
import { existsSync } from "node:fs";
import { assets } from "../src/content/assets.ts";
import { site } from "../src/config/site.ts";

const paths = [
  ...assets.filter((a) => a.available).flatMap((a) => [...a.files.map((f) => f.path), a.preview]),
  site.bundle,
  site.logoPack,
  site.logo,
  site.wavePattern,
].filter(Boolean);

const missing = paths.filter((p) => !existsSync(`public${p}`));
if (missing.length) {
  console.error("Missing asset files:\n" + missing.join("\n"));
  process.exit(1);
}
console.log(`Checked ${paths.length} asset paths.`);
