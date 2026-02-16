// Custom Service Worker for Offline First Aid App
// Precaches critical pages including all emergency scenarios
// Handles Next.js App Router with RSC payloads

const CACHE_NAME = 'offline-first-aid-v2';
const OFFLINE_FALLBACK = '/_offline';

// Pages to precache immediately on service worker installation
const PRECACHE_URLS = [
  '/',
  '/home',
  '/_offline',
  '/emergency',
  // All emergency scenario pages
  '/emergency/snake-bite',
  '/emergency/burns',
  '/emergency/heatstroke',
  '/emergency/fractures',
  '/emergency/bleeding',
  '/emergency/fainting',
  '/emergency/fatigue',
  '/emergency/dehydration',
  '/emergency/heart-attack',
  '/emergency/choking',
  '/emergency/electric-shock',
  '/emergency/drowning',
  '/emergency/stroke',
  '/emergency/seizures',
  // Other key pages
  '/quiz',
  '/learn',
  '/kit',
  '/contacts',
  '/share-location',
  '/settings',
];

// Install event - precache all critical URLs
self.addEventListener('install', (event) => {
  console.log('[Service Worker] Installing...');
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[Service Worker] Precaching critical pages');
      // Cache pages one by one to avoid failure on single page error
      const cachePromises = PRECACHE_URLS.map(url => 
        cache.add(url).catch(err => {
          console.warn('[Service Worker] Failed to cache:', url, err);
          return Promise.resolve(); // Continue even if one fails
        })
      );
      return Promise.all(cachePromises);
    }).then(() => {
      console.log('[Service Worker] Installed successfully');
      return self.skipWaiting();
    }).catch((error) => {
      console.error('[Service Worker] Installation failed:', error);
    })
  );
});

// Activate event - claim clients and clean old caches
self.addEventListener('activate', (event) => {
  console.log('[Service Worker] Activating...');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name.startsWith('offline-first-aid-') && name !== CACHE_NAME)
          .map((name) => {
            console.log('[Service Worker] Deleting old cache:', name);
            return caches.delete(name);
          })
      );
    }).then(() => {
      console.log('[Service Worker] Activated and claiming clients');
      return self.clients.claim();
    })
  );
});

// Fetch event - serve from cache, fallback to network, then offline page
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !== 'GET') {
    return;
  }

  // Skip cross-origin requests
  if (url.origin !== location.origin) {
    return;
  }

  // Skip Next.js build-time requests and HMR
  if (url.pathname.includes('/_next/webpack-hmr') || 
      url.pathname.includes('/__nextjs_') ||
      url.searchParams.has('_rsc')) {
    return;
  }

  // Handle navigation requests (page loads)
  if (request.mode === 'navigate' || request.headers.get('accept')?.includes('text/html')) {
    event.respondWith(handlePageNavigation(request, url));
    return;
  }

  // Handle static assets
  event.respondWith(handleStaticAsset(request, url));
});

// Handle page navigation with cache-first for precached pages
async function handlePageNavigation(request, url) {
  try {
    // Check if this is a precached page
    const isPrecached = PRECACHE_URLS.some(precacheUrl => {
      // Exact match or matches without trailing slash
      return url.pathname === precacheUrl || 
             url.pathname === precacheUrl + '/' ||
             url.pathname + '/' === precacheUrl;
    });

    if (isPrecached) {
      // For precached pages, try cache first (faster offline experience)
      const cachedResponse = await caches.match(request);
      if (cachedResponse) {
        console.log('[Service Worker] Serving from cache:', url.pathname);
        // Try to update cache in background
        fetch(request).then(response => {
          if (response && response.ok) {
            caches.open(CACHE_NAME).then(cache => {
              cache.put(request, response);
            });
          }
        }).catch(() => {/* ignore errors */});
        
        return cachedResponse;
      }
    }

    // Try network for non-precached pages or if cache miss
    const networkResponse = await fetch(request);
    if (networkResponse && networkResponse.ok) {
      // Cache successful responses
      const responseClone = networkResponse.clone();
      caches.open(CACHE_NAME).then((cache) => {
        cache.put(request, responseClone);
      });
      console.log('[Service Worker] Fetched and cached:', url.pathname);
    }
    return networkResponse;

  } catch (error) {
    // Network failed - try cache
    console.log('[Service Worker] Network failed, using cache:', url.pathname);
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }

    // Last resort: offline page
    console.log('[Service Worker] No cache, showing offline page');
    const offlinePage = await caches.match(OFFLINE_FALLBACK);
    return offlinePage || new Response('Offline', { 
      status: 503,
      headers: { 'Content-Type': 'text/html' }
    });
  }
}

// Handle static assets with cache-first strategy
async function handleStaticAsset(request, url) {
  const cachedResponse = await caches.match(request);
  if (cachedResponse) {
    return cachedResponse;
  }

  try {
    const networkResponse = await fetch(request);
    if (networkResponse && networkResponse.ok) {
      const responseClone = networkResponse.clone();
      caches.open(CACHE_NAME).then((cache) => {
        cache.put(request, responseClone);
      });
    }
    return networkResponse;
  } catch (error) {
    console.error('[Service Worker] Failed to fetch asset:', url.pathname);
    // For critical Next.js assets that fail, this will cause the page to show loading indicators
    // but won't crash the app
    return new Response('', { status: 404 });
  }
}

// Handle messages from clients
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

console.log('[Service Worker] Loaded');
