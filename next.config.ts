import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // The Nexus case-study preview is an SVG. Next blocks SVG through
    // its image optimizer by default; allow it, sandboxed so the SVGs can't run scripts.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
