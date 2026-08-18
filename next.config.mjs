import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.js");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    // react-icons entry points are large barrel files that re-export thousands
    // of modules; this rewrites the imports to their source paths at build time.
    optimizePackageImports: ["react-icons"],
  },
  // Consolidate SEO on a single canonical domain: permanently redirect the
  // secondary domain (samuel.dorismond.fr) to the primary one (dorismond.fr).
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "samuel.dorismond.fr" }],
        destination: "https://dorismond.fr/:path*",
        permanent: true,
      },
      // The site is one narrative page: /about and /contact stopped being
      // routes and became sections of it. These keep every link that ever
      // pointed at them - inbound, in a CV, in someone's bookmarks - working,
      // and land the visitor on the right part of the page.
      {
        source: "/:locale(fr|en)/about",
        destination: "/:locale#about",
        permanent: true,
      },
      {
        source: "/:locale(fr|en)/contact",
        destination: "/:locale#contact",
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
