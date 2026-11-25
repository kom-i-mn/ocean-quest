/** @type {import('next').NextConfig} */
const nextConfig = {
  // PDF font files are read from disk at runtime; make sure Vercel bundles them.
  outputFileTracingIncludes: {
    "/api/diagnosis-report": ["./assets/fonts/**"],
  },
  // Don't advertise "X-Powered-By: Next.js" — reduces easy version fingerprinting.
  poweredByHeader: false,
  // eBookは2026-11-25に廃止。旧URLはnote記事一覧へ案内する
  async redirects() {
    return [{ source: "/ebooks", destination: "/notes", permanent: false }];
  },
};

export default nextConfig;
