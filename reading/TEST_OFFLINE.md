# How to Test Offline Functionality

## Quick Test Steps

### 1. Start the Production Server
The server is already running at: http://localhost:3000

### 2. Open in Browser
Navigate to: http://localhost:3000

### 3. Wait for Service Worker Installation
1. Open Chrome DevTools (F12)
2. Go to **Application** tab → **Service Workers**
3. Wait for status to show: "Activated and running"
4. You should see: `sw.js` registered

### 4. Check Precached Pages
In Chrome DevTools:
1. Go to **Application** tab → **Cache Storage**
2. Expand **offline-first-aid-v1**
3. Verify these pages are cached:
   - `/`
   - `/home`
   - `/emergency`
   - `/emergency/snake-bite`
   - `/emergency/burns`
   - `/emergency/heatstroke`
   - `/emergency/fractures`
   - `/emergency/bleeding`
   - `/emergency/fainting`
   - `/emergency/fatigue`
   - `/emergency/dehydration`
   - `/emergency/heart-attack`
   - `/emergency/choking`
   - `/emergency/electric-shock`
   - `/emergency/drowning`
   - `/emergency/stroke`
   - `/emergency/seizures`

### 5. Test Offline Mode
1. In Chrome DevTools, go to **Network** tab
2. Check "Offline" checkbox (simulates no internet)
3. Try navigating to emergency pages:
   - http://localhost:3000/emergency/snake-bite ✓
   - http://localhost:3000/emergency/burns ✓
   - http://localhost:3000/emergency/heart-attack ✓
   
**Expected Result**: Pages should load instantly from cache, not show "You're offline"

### 6. Console Logs to Watch
Open Console tab in DevTools, you should see:
```
[Service Worker] Loaded
[Service Worker] Installing...
[Service Worker] Precaching critical pages
[Service Worker] Installed successfully
[Service Worker] Activated
[SW Registration] Service worker registered successfully
```

When navigating offline:
```
[Service Worker] Serving from cache: /emergency/snake-bite
```

## Mobile Testing

### Android Chrome
1. Visit https://your-domain.com
2. Install as PWA (if prompted)
3. Turn on Airplane Mode
4. Open the app
5. Navigate to any emergency scenario
6. Should work perfectly offline

### iOS Safari
1. Visit site in Safari
2. Tap Share → Add to Home Screen
3. Enable Airplane Mode  
4. Open from home screen
5. Test emergency scenarios

## Troubleshooting

### Service Worker Not Registering
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- Clear cache and reload
- Check Console for errors

### Pages Not Loading Offline
- Ensure you visited the pages at least once while online
- Check cache storage contains the pages

### "You're offline" Still Showing
- Verify service worker is "activated"
- Check Network tab shows service worker intercepting requests
- Look for cache hits in Network tab

## Success Criteria
✅ Service worker registers successfully  
✅ All 14 emergency pages precached  
✅ Emergency pages load instantly offline  
✅ No "You're offline" message for emergency routes  
✅ Fallback works for uncached pages  
