import { writeFile } from "node:fs/promises";
import vapor from "@vaporcss/plugin/vite";
import type { AstroIntegration } from "astro";

const STYLESHEET = "vapor.css";

/**
 * Runs VaporCSS in an Astro site.
 *
 * In a static build, Astro renders the pages with a temporary server bundle
 * and then deletes it. VaporCSS writes its stylesheet into that bundle, so the
 * stylesheet would be deleted too. This keeps a copy and writes it next to the
 * pages.
 */
export function vaporcss(): AstroIntegration {
  let stylesheet: string | undefined;

  return {
    name: "vaporcss",
    hooks: {
      "astro:config:setup": ({ updateConfig }) => {
        updateConfig({
          vite: {
            plugins: [
              vapor({ fileName: STYLESHEET }),
              {
                name: "vaporcss:keep-stylesheet",
                apply: "build",
                enforce: "post",
                generateBundle(_options, bundle) {
                  const asset = bundle[STYLESHEET];
                  if (asset?.type === "asset") {
                    stylesheet = asset.source.toString();
                  }
                },
              },
            ],
          },
        });
      },
      "astro:build:done": async ({ dir }) => {
        if (!stylesheet) {
          throw new Error(`VaporCSS did not produce ${STYLESHEET}.`);
        }
        await writeFile(new URL(STYLESHEET, dir), stylesheet);
      },
    },
  };
}
