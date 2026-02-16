# Offline Testing Guide

## Why Your Test Failed

The screenshot shows testing on `localhost:3000` which is **development mode**. The service worker is intentionally disabled in dev mode because:
- Next.js dev server uses hot-reload which conflicts with service worker caching
- Service workers cache aggressively and interfere with development

## Method 1: Test Production Build (Recommended)

This tests the actual production offline functionality:

```powershell
# 1. Build the production version
npm run build

# 2. Start production server
npm start

# 3. Open browser to http://localhost:3000

# 4. Open DevTools (F12) > Application tab > Service Workers
# Verify service worker is registered

# 5. Go to /emergency/burns (or any emergency scenario)
# Verify page loads correctly

# 6. In DevTools Network tab, check "Offline" checkbox

# 7. Navigate to different emergency scenarios
# All pages should load from cache now!
```

## Method 2: Enable SW in Development (For Testing Only)

If you need to test in dev mode:

```powershell
# Set environment variable and start dev server
$env:NEXT_PUBLIC_ENABLE_SW="true"; npm run dev
```

Then test offline functionality.

**Warning:** This may cause caching issues during development. Clear site data if things behave strangely.

## Method 3: Test with Production Preview

Using a static server for more realistic testing:

```powershell
# 1. Build the app
npm run build

# 2. Install serve globally (if not installed)
npm install -g serve

# 3. Serve the production build
serve out -l 3000

# 4. Test offline functionality as described in Method 1
```

## Verification Checklist

✅ **Service Worker Registered**
- Open DevTools > Application > Service Workers
- Should show "Status: activated and is running"
- Should show scope: "/" 

✅ **Cache Populated**
- Open DevTools > Application > Cache Storage
- Should see "offline-first-aid-v2" cache
- Should contain 24 URLs (all pages)

✅ **Offline Navigation Works**
- Go online first, visit homepage
- Enable offline mode in DevTools Network tab
- Navigate to /emergency/burns, /emergency/snake-bite, etc.
- All emergency scenarios should load instantly from cache

✅ **Assets Load Offline**
- With offline mode enabled
- CSS, JS, images, icons should all load
- No ERR_INTERNET_DISCONNECTED errors in Network tab

## Troubleshooting

### "Service Worker not registered"
- Make sure you're testing in production mode (`npm run build && npm start`)
- OR set NEXT_PUBLIC_ENABLE_SW=true for dev mode
- Check browser console for registration errors

### "Pages don't load offline"
- Visit the homepage FIRST while online (to install SW)
- Wait 2-3 seconds for all pages to cache
- Check DevTools > Application > Cache Storage to verify cache has content

### "Some assets fail to load"
- Clear browser cache and site data completely
- Rebuild: `npm run build`
- Start fresh: `npm start`
- Visit homepage again to reinstall SW

### "ERR_INTERNET_DISCONNECTED in screenshot"
- You tested in dev mode without the SW enabled
- Follow Method 1 above for correct testing

## Understanding Service Worker Lifecycle

1. **First Visit (Online)**
   - Service worker registers
   - Precaches 24 critical pages
   - Ready for offline use

2. **Subsequent Visits (Online)**
   - Pages load from network
   - Cache updates in background
   - Always have latest content

3. **Offline Visit**
   - All requests intercepted by SW
   - Pages served from cache
   - Full app functionality available

## Next Steps

After testing offline functionality:
1. Test on actual mobile device using Chrome DevTools remote debugging
2. Deploy to production hosting (Vercel, Netlify, etc.)
3. Test offline functionality on real mobile networks
4. Consider adding offline data persistence for user-generated content (contacts, progress)
