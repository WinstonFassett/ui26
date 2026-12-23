// Checks that every theme block (light and dark) declares the full token contract.
// Contract = union of all variables declared by any theme block of the same kind.
// Dark blocks are peers, not children: whatever they omit falls through to :root (shad).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "../registry/themes");
const blocks = [];
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".css"))) {
  const css = fs.readFileSync(path.join(dir, f), "utf8");
  for (const m of css.matchAll(/\[data-theme="([a-z0-9-]+)"\]\s*\{([^}]*)\}/g)) {
    const vars = new Set([...m[2].matchAll(/(--[a-z0-9-]+)\s*:/g)].map((v) => v[1]));
    blocks.push({ name: m[1], dark: m[1].endsWith("-dark"), vars });
  }
}
let bad = 0;
for (const dark of [false, true]) {
  const group = blocks.filter((b) => b.dark === dark);
  const union = new Set(group.flatMap((b) => [...b.vars]));
  for (const b of group) {
    const missing = [...union].filter((v) => !b.vars.has(v));
    if (missing.length) {
      bad++;
      console.log(`${b.name}: missing ${missing.length} of ${union.size}: ${missing.join(" ")}`);
    }
  }
}
console.log(bad ? `\n${bad} block(s) incomplete` : `all ${blocks.length} theme blocks complete`);
process.exit(bad ? 1 : 0);
