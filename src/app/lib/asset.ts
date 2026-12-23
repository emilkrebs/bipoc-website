// Prefixes a path in /public with the configured basePath.
//
// Next.js prepends basePath to <Link> and /_next assets automatically, but NOT
// to files referenced from /public. When the site is served from a sub-path
// (GitHub Pages project site: /bipoc-website), every public asset path must be
// passed through this helper.
//
// NEXT_PUBLIC_BASE_PATH is set in the deploy workflow; leave it unset locally
// and when the site is served from the root of a domain.

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
    if (!path.startsWith("/")) return path; // already absolute or relative
    return `${BASE_PATH}${path}`;
}
