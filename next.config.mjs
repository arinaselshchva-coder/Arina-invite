/** @type {import('next').NextConfig} */
// Для экспорта на GitHub Pages сборка запускается с DEPLOY_BASE_PATH=/имя-репозитория:
// включается статический экспорт (output: "export") и префикс пути.
// Обычная сборка и предпросмотр идут без него и остаются в корне.
const basePath = process.env.DEPLOY_BASE_PATH ?? "";

const nextConfig = {
  ...(basePath
    ? {
        basePath,
        trailingSlash: true,
        output: "export",
        images: { unoptimized: true },
      }
    : {
        images: { remotePatterns: [] },
        async headers() {
          return [
            {
              // Apply to all pages in the app
              source: "/:path*",
              headers: [
                {
                  key: "Content-Security-Policy",
                  // Allow any site to embed this page in an <iframe>
                  value: "frame-ancestors *;",
                },
                // NOTE: X-Frame-Options is legacy and does not support a wildcard;
                // if your platform injects X-Frame-Options: SAMEORIGIN you may need
                // to remove/override it via platform settings.
              ],
            },
          ];
        },
      }),
};

export default nextConfig;
