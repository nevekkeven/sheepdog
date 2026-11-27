/** Prefixes /public paths with the basePath (required on GitHub Pages). */
export const withBase = (path: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
