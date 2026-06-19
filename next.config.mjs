/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Type errors still fail the build (see tsconfig "strict"); ESLint style rules
  // don't block deploys. Run `npm run lint` locally to check them.
  eslint: { ignoreDuringBuilds: true },
  // Images are mostly inline SVG/gradients for speed; allow remote placeholders if you swap them in.
  images: {
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
  async headers() {
    return [
      {
        // Long-cache the static assets folder.
        source: "/assets/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;

// Makes Cloudflare bindings (e.g. the Hyperdrive DB) available during local
// `next dev`, mirroring how they're injected on Workers in production.
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
