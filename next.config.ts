import type { NextConfig } from "next";
import { legacyServiceRedirects } from "./src/lib/services";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  images: { formats: ["image/avif", "image/webp"] },
  serverExternalPackages: ["pg"],
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    // URLs from the client's previous Squarespace site, and renamed service pages.
    return [
      // Easy-to-remember admin address; /dashboard sends signed-out visitors to the sign-in page.
      { source: "/admin", destination: "/dashboard", permanent: false },
      { source: "/admin/:path*", destination: "/dashboard/:path*", permanent: false },
      { source: "/faqs-4", destination: "/faq", permanent: true },
      { source: "/coverage-area", destination: "/areas", permanent: true },
      { source: "/appointments", destination: "/get-a-quote", permanent: true },
      { source: "/book-appraisal", destination: "/get-a-quote", permanent: true },
      { source: "/pricing", destination: "/get-a-quote", permanent: true },
      { source: "/team", destination: "/about#team", permanent: true },
      { source: "/our-team", destination: "/about#team", permanent: true },
      ...Object.entries(legacyServiceRedirects).map(([from, to]) => ({ source: `/services/${from}`, destination: `/services/${to}`, permanent: true })),
    ];
  },
};

export default nextConfig;
