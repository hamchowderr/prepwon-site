import type { NextConfig } from "next";

const APP = "https://app.prepwon.com";

const config: NextConfig = {
  // Types are checked by `npm run typecheck` (TypeScript 7), not by next build.
  typescript: { ignoreBuildErrors: true },
  async redirects() {
    return [
      // Vercel's own address for the site would otherwise be a second copy in search results.
      {
        source: "/:path*",
        has: [{ type: "host", value: "prepwon-site.vercel.app" }],
        destination: "https://prepwon.com/:path*",
        permanent: true,
      },
      // prepwon is in beta with no pricing; old links land on the start page.
      { source: "/pricing", destination: "/start", permanent: false },
      // The app lives on its own address.
      { source: "/sign-in", destination: `${APP}/sign-in`, permanent: false },
      { source: "/app/:path*", destination: `${APP}/app/:path*`, permanent: false },
    ];
  },
};

export default config;
