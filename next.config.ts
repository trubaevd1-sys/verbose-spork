import type { NextConfig } from "next";

/**
 * GITHUB_PAGES=true → статичний експорт для GitHub Pages (див. .github/workflows/pages.yml).
 * Без цієї змінної — звичайна збірка з сервером (Vercel): працює API заявок → Telegram.
 */
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const turbopack: NextConfig["turbopack"] = {
  rules: {
    "*.css": {
      loaders: ["@tailwindcss/turbopack"],
      as: "*.css",
    },
  },
};

const serverConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  turbopack,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

// Статичний експорт не підтримує Cache Components, оптимізацію зображень і headers()
const pagesConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack,
};

export default isPages ? pagesConfig : serverConfig;
