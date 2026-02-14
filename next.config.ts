import type { NextConfig } from "next";
import withPWAInit from "@ducanh2912/next-pwa";

const withPWA = withPWAInit({
  dest: "public",
  register: true,
  disable: process.env.NODE_ENV === "development",
  cacheOnFrontEndNav: true,
  cacheStartUrl: true,
  dynamicStartUrl: false,
  reloadOnOnline: false,
  fallbacks: {
    document: "/_offline",
  },
  workboxOptions: {
    disableDevLogs: true,
    cleanupOutdatedCaches: true,
    skipWaiting: true,
    clientsClaim: true,
    // Precache critical pages for immediate offline availability
    // Minimal precache list to prevent broken installs
    additionalManifestEntries: [
      { url: '/', revision: null },
      { url: '/home', revision: null },
      { url: '/_offline', revision: null },
    ],
    // Runtime caching strategies
    runtimeCaching: [
      // CRITICAL: Cache RSC payloads for App Router navigation
      {
        urlPattern: ({ url }) => url.searchParams.has('_rsc'),
        handler: "StaleWhileRevalidate",
        options: {
          cacheName: "rsc-data",
          expiration: {
            maxEntries: 100,
            maxAgeSeconds: 24 * 60 * 60, // 24 hours
          },
          cacheableResponse: {
            statuses: [0, 200],
          },
        },
      },
      {
        urlPattern: /^https:\/\/fonts\.(?:googleapis|gstatic)\.com\/.*/i,
        handler: "CacheFirst",
        options: {
          cacheName: "google-fonts",
          expiration: {
            maxEntries: 10,
            maxAgeSeconds: 365 * 24 * 60 * 60, // 1 year
          },
        },
      },
      {
        urlPattern: /\.(?:png|jpg|jpeg|svg|gif|webp|ico|avif)$/i,
        handler: "CacheFirst",
        options: {
          cacheName: "images",
          expiration: {
            maxEntries: 100,
            maxAgeSeconds: 30 * 24 * 60 * 60, // 30 days
          },
        },
      },
      {
        urlPattern: /\.(?:js|css|woff|woff2|ttf|otf|eot)$/i,
        handler: "CacheFirst",
        options: {
          cacheName: "static-resources",
          expiration: {
            maxEntries: 100,
            maxAgeSeconds: 7 * 24 * 60 * 60, // 7 days
          },
        },
      },
      {
        urlPattern: /\/_next\/data\/.*/i,
        handler: "StaleWhileRevalidate",
        options: {
          cacheName: "next-data",
          expiration: {
            maxEntries: 50,
            maxAgeSeconds: 24 * 60 * 60, // 24 hours
          },
        },
      },
      {
        urlPattern: /\/_next\/static\/.*/i,
        handler: "CacheFirst",
        options: {
          cacheName: "next-static",
          expiration: {
            maxEntries: 100,
            maxAgeSeconds: 365 * 24 * 60 * 60, // 1 year
          },
        },
      },
      // CRITICAL: Cache emergency pages with StaleWhileRevalidate for instant offline access
      // Since these are now static, we can serve cached content immediately while updating in background
      {
        urlPattern: ({ url }) => {
          return url.pathname.startsWith('/emergency/') && !url.pathname.includes('.');
        },
        handler: "StaleWhileRevalidate",
        options: {
          cacheName: "emergency-pages",
          expiration: {
            maxEntries: 50,
            maxAgeSeconds: 90 * 24 * 60 * 60, // 90 days
          },
          cacheableResponse: {
            statuses: [0, 200],
          },
        },
      },
      // Cache all pages with NetworkFirst for offline fallback
      {
        urlPattern: ({ request }) => request.mode === 'navigate',
        handler: "StaleWhileRevalidate",
        options: {
          cacheName: "pages",
          expiration: {
            maxEntries: 100,
            maxAgeSeconds: 30 * 24 * 60 * 60, // 30 days
          },
          cacheableResponse: {
            statuses: [0, 200],
          },
          // CRITICAL for mobile: Ensure pages are cached even on slow connections
          plugins: [
            {
              cacheWillUpdate: async ({ response }) => {
                // Cache any successful response, even if it's partial
                if (response && (response.status === 200 || response.status === 0)) {
                  return response;
                }
                return null;
              },
            },
          ],
        },
      },
      // MOBILE FIX: Explicitly cache all app routes for offline access
      {
        urlPattern: ({ url }) => {
          const pathsToCache = [
            '/emergency',
            '/quiz',
            '/learn',
            '/kit',
            '/contacts',
            '/share-location',
            '/settings',
          ];
          return pathsToCache.some(path => url.pathname.startsWith(path));
        },
        handler: "StaleWhileRevalidate",
        options: {
          cacheName: "app-pages",
          expiration: {
            maxEntries: 50,
            maxAgeSeconds: 30 * 24 * 60 * 60,
          },
          cacheableResponse: {
            statuses: [0, 200],
          },
        },
      },
      // Cache API calls briefly
      {
        urlPattern: /\/api\/.*/i,
        handler: "NetworkFirst",
        options: {
          cacheName: "api-cache",
          networkTimeoutSeconds: 5,
          expiration: {
            maxEntries: 50,
            maxAgeSeconds: 5 * 60, // 5 minutes
          },
        },
      },
    ],
  },
});

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  // Security headers
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin'
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(self), interest-cohort=()'
          }
        ],
      },
    ];
  },

  // Image optimization
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // Compiler options
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? {
      exclude: ['error', 'warn'],
    } : false,
  },

  // Turbopack config to silence the warning
  turbopack: {},
};

export default withPWA(nextConfig);
