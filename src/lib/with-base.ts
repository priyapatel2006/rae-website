/**
 * Adds the folder the site is served from, such as `/repo-name/develop` on
 * GitHub Pages. Next.js only does this by itself for its own files.
 */
export const withBase = (path: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
