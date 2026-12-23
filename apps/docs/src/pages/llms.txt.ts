import type { APIRoute } from "astro";
import { COMPONENTS, FRAMEWORKS, supportsFramework } from "../../registry/registry.meta";

// llms.txt (https://llmstxt.org): index for agents. Install URLs are per framework.
const SITE = "https://winston-ui26.netlify.app";

export const GET: APIRoute = () => {
  const lines: string[] = [];
  lines.push("# ui26");
  lines.push("");
  lines.push("> Cross-framework UI components (React, Svelte, Astro). Source-distributed through shadcn-compatible registries: you copy the code in and own it. Styling is shared Tailwind Variants (`*.tv.ts`) driven by a semantic token contract; themes are separate CSS.");
  lines.push("");
  lines.push("## Install");
  lines.push("");
  lines.push(`- Install one component: \`npx shadcn add ${SITE}/r/<framework>/<name>.json\` where framework is react, svelte or astro.`);
  lines.push(`- Themes: \`${SITE}/r/themes/<name>.json\` (registry:theme, light and dark cssVars) or all of them as CSS at \`${SITE}/r/themes.json\`.`);
  lines.push(`- Full source of every tv file and its component list: [llms-full.txt](${SITE}/llms-full.txt)`);
  lines.push("");
  for (const fw of FRAMEWORKS) {
    lines.push(`## Components for ${fw}`);
    lines.push("");
    for (const c of COMPONENTS) {
      if (!supportsFramework(c.name, fw)) continue;
      lines.push(`- [${c.title}](${SITE}/r/${fw}/${c.name}.json): ${c.description}`);
    }
    lines.push("");
  }
  lines.push("## Docs");
  lines.push("");
  lines.push(`- [Documentation](${SITE})`);
  lines.push(`- [Registry index, react](${SITE}/r/react/registry.json)`);
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
