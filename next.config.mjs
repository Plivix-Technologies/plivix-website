// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // the Docker image (own server) runs the small standalone build
  output: process.env.VERCEL ? undefined : "standalone",
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" },
    ],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "gsap", "@react-three/drei"],
    // the dev server kept every recompile in memory and ran out after a few
    // hours of edits (see also --max-old-space-size in the dev script)
    webpackMemoryOptimizations: true,
  },
  // Pages taken down: send old links somewhere useful instead of a 404.
  // The old inner pages (pre-redesign copy, still indexed by search engines
  // with out-of-date company details) move permanently to the matching
  // section of the home page. /about and /contact are real pages again, and
  // case studies (/portfolio/<slug>) stay.
  async redirects() {
    return [
      { source: "/team", destination: "/", permanent: true },
      { source: "/pricing", destination: "/#contact-form", permanent: true },
      { source: "/services", destination: "/#services", permanent: true },
      { source: "/solutions", destination: "/#services", permanent: true },
      { source: "/products", destination: "/#services", permanent: true },
      { source: "/portfolio", destination: "/#work", permanent: true },
      { source: "/internships", destination: "/", permanent: true },
    ];
  },
  async headers() {
    const security = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
    ];
    const longCache = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];
    return [
      { source: "/:path*", headers: security },
      { source: "/images/:path*", headers: longCache },
      { source: "/fonts/:path*", headers: longCache },
      { source: "/models/:path*", headers: longCache },
    ];
  },
};

export default nextConfig;
