import type { APIRoute } from "astro";
import { COMPONENTS } from "../../registry/registry.meta";

// llms-full.txt: every shared *.tv.ts file inline, because the tv files are the styling contract
// all framework siblings use.
const SITE = "https://winston-ui26.netlify.app";
const TV_FILES = import.meta.glob("../../registry/*/*.tv.ts", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

export const GET: APIRoute = () => {
  const out: string[] = ["# ui26, full reference", "", `Index: ${SITE}/llms.txt`, ""];
  out.push("## Component list", "");
  for (const c of COMPONENTS) out.push(`- ${c.name}: ${c.description}`);
  out.push("", "## Shared tv files", "");
  for (const [path, src] of Object.entries(TV_FILES).sort(([a], [b]) => a.localeCompare(b))) {
    const rel = path.replace("../../registry/", "");
    out.push(`### ${rel}`, "", "```ts", src.trim(), "```", "");
  }
  return new Response(out.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
