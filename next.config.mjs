/** @type {import('next').NextConfig} */

// Set NEXT_PUBLIC_BASE_PATH when the site is served from a sub-path
// (e.g. GitHub Pages project sites: "/bipoc-website").
// Leave empty when the site is served from the root of a domain.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig = {
  reactStrictMode: true,
  output: "export",
  distDir: "out",
  basePath,
  trailingSlash: true,
  allowedDevOrigins: ["localhost:3000"],
  images: {
    domains: ["github.com"],
    unoptimized: true,
    minimumCacheTTL: 60 * 60 * 6, // 6 hours
  },
  // Ensure proper static generation
  generateBuildId: async () => {
    return "bipoc-static-build";
  },
};

export default nextConfig;
