export const site = {
  /** Must match the custom domain in the Pages settings of the repository. */
  url: "https://blog.lagbox.dev",
  /** The folder of the domain that the site is in. */
  base: "/",
  name: "sepp @ lagbox",
  description: "Notes on web development, and the tools I build: Guardrayl, Polyph and VaporCSS.",
  github: "https://github.com/seppwc",
  linkedin: "https://www.linkedin.com/in/joseph-wikramaratna-clarke-825209177",
};

/** Returns the address of a page or file, such as `sitePath("blog/")`, inside the site's folder. */
export function sitePath(path = ""): string {
  return `${site.base}${path}`;
}
