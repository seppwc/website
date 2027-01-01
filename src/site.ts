export const site = {
  /** With an own domain, use its address here and "/" as the base. */
  url: "https://seppwc.github.io",
  /** The folder of the domain that the site is in. */
  base: "/website/",
  name: "seppcodes",
  description: "Notes on web development, and the tools I build: Guardrayl, Polyph and VaporCSS.",
  github: "https://github.com/seppwc",
};

/** Returns the address of a page or file, such as `sitePath("blog/")`, inside the site's folder. */
export function sitePath(path = ""): string {
  return `${site.base}${path}`;
}
