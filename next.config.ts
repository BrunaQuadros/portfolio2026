import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GridLink and Impact Hero are the original pages of the old Webflow
  // portfolio, kept as they were. They are plain HTML files in
  // public/webflow-archive with their own styles and scripts, so nothing from
  // this portfolio's design applies to them. These lines give them the same
  // kind of address as the other case studies.
  async rewrites() {
    return [
      { source: "/case-studies/gridlink", destination: "/webflow-archive/gridlink.html" },
      { source: "/case-studies/impact-hero", destination: "/webflow-archive/impact-hero.html" },
      // Not from the old portfolio: built from Figma in the same style
      { source: "/case-studies/crypto", destination: "/webflow-archive/crypto.html" },
    ];
  },
};

export default nextConfig;
