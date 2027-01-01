import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { vaporcss } from "./integrations/vaporcss";
import { site } from "./src/site";

export default defineConfig({
  site: site.url,
  base: site.base,
  integrations: [vaporcss(), mdx(), sitemap()],
  markdown: {
    shikiConfig: { theme: "github-dark-default" },
  },
});
