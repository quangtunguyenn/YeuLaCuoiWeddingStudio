import type { NextConfig } from "next";

/** Ảnh gốc trong /public: cache dài ở trình duyệt + CDN (đổi ảnh thì đổi tên file). */
const STATIC_IMAGE_CACHE = "public, max-age=2592000, stale-while-revalidate=604800";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    // AVIF nhỏ hơn WebP ~20–30%; trình duyệt cũ tự lùi về WebP
    formats: ["image/avif", "image/webp"],
    qualities: [75],
    // bỏ 3840px — ảnh nguồn tối đa 2048px nên không cần biến thể lớn hơn
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    minimumCacheTTL: 2678400, // 31 ngày
  },
  async headers() {
    return ["/photos/:path*", "/brand/:path*", "/fonts/:path*"].map((source) => ({
      source,
      headers: [{ key: "Cache-Control", value: STATIC_IMAGE_CACHE }],
    }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
