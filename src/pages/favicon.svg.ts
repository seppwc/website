import boxLogo from "../layout/box-logo.svg?raw";

/** An icon has no page to take its color from, so it follows the visitor's system setting itself. */
const ICON_COLORS =
  "<style>svg{color:#21131f}@media (prefers-color-scheme:dark){svg{color:#f8f0f6}}</style>";

export function GET(): Response {
  return new Response(boxLogo.replace("<path", `${ICON_COLORS}<path`), {
    headers: { "Content-Type": "image/svg+xml" },
  });
}
