import { createHash } from "node:crypto";
import { glob, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import vapor from "@vaporcss/plugin/vite";
import type { AstroIntegration } from "astro";

const STYLESHEET = "vapor.css";
const VERSION_LENGTH = 10;

/**
 * Runs VaporCSS in an Astro site.
 *
 * In a static build, Astro renders the pages with a temporary server bundle
 * and then deletes it. VaporCSS writes its stylesheet into that bundle, so the
 * stylesheet would be deleted too. This keeps a copy and writes it next to the
 * pages.
 *
 * It also adds a version to the stylesheet's address in each page. Without it, a
 * returning visitor gets a new page with the old stylesheet from their browser's
 * cache, and the class names in the two do not match.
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
        await addStylesheetVersion(dir, stylesheet);
      },
    },
  };
}

async function addStylesheetVersion(dir: URL, stylesheet: string): Promise<void> {
  const version = createHash("sha256").update(stylesheet).digest("hex").slice(0, VERSION_LENGTH);
  const link = `${STYLESHEET}"`;

  for await (const page of glob("**/*.html", { cwd: fileURLToPath(dir) })) {
    const file = new URL(page, dir);
    const html = await readFile(file, "utf8");
    if (!html.includes(link)) {
      throw new Error(`${page} does not link to ${STYLESHEET}.`);
    }
    await writeFile(file, html.replace(link, `${STYLESHEET}?v=${version}"`));
  }
}
