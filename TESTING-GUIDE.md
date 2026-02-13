# Testing Guide - Emergency Cards & Mobile Offline Fixes

## Fixes Applied

### 1. ✅ Emergency Cards Click Navigation
**Issue**: Cards on `/emergency` page were not clickable
**Fix**: Added `useRouter` hook with proper client-side navigation
**File Modified**: `src/app/emergency/page.tsx`

```typescript
// Now uses Next.js router for navigation
const handleEmergencySelect = (id: string) => {
  router.push(`/emergency/${id}`);
};
```

### 2. ✅ Mobile Offline Page Rendering
**Issue**: Pages except landing and home showed nothing on mobile in offline mode
**Fixes Applied**:

#### A. Enhanced Service Worker Caching (next.config.ts)
- Added mobile-specific cache plugins with explicit response handling
- Created dedicated "app-pages" cache for all main routes
- Ensured all responses (status 0 and 200) are cached for mobile compatibility

#### B. Improved Page Preloading (usePagePreload.ts)
- Changed from simple prefetch to explicit fetch with response consumption
- Added sequential loading with delays for mobile browsers
- Preloads all critical routes: `/emergency`, `/quiz`, `/learn`, `/kit`, etc.

#### C. Enhanced Debugging (ClientProviders.tsx)
- Added cache inspection logging
- Shows which pages are cached and available offline
- Monitors service worker controller changes

---

## Testing Instructions

### Part 1: Test Emergency Card Navigation (Desktop & Mobile)

#### Desktop Testing:
1. **Start production server**:
   ```bash
   npm run build
   npm start
   ```

2. **Navigate to Emergency page**:
   - Open `http://localhost:3000/emergency`

3. **Click any emergency card** (e.g., "Heart Attack", "Burns", "Snake Bite")
   - ✅ **EXPECTED**: Card should be clickable and take you to the specific emergency page
   - ❌ **BEFORE**: Cards did nothing when clicked

4. **Verify navigation works**:
   - Click different emergency cards
   - Press browser back button and click again
   - All cards should navigate properly

#### Mobile Testing:
1. **Open Chrome DevTools** (F12)
2. **Toggle device emulation** (Ctrl+Shift+M)
3. **Select mobile device** (iPhone 14 Pro, Samsung Galaxy S20, etc.)
4. **Repeat steps 2-4 from desktop testing**
   - Emergency cards should be tappable
   - Navigation should work smoothly

---

### Part 2: Test Mobile Offline Functionality

#### Step 1: Prepare for Offline Testing
1. **Build and start production server**:
   ```bash
   npm run build
   npm start
   ```

2. **Open in Chrome**: `http://localhost:3000`

3. **Open DevTools Console** (F12 → Console tab)
   - Look for these logs:
     ```
     [PWA] Service Worker ready: http://localhost:3000/
     [Preload] Starting page preload for offline cache
     [Preload] ✓ /emergency
     [Preload] ✓ /quiz
     [Preload] ✓ /learn
     [Preload] Complete - all pages cached for offline use
     ```

4. **Check cache contents**:
   - DevTools → Application → Cache Storage
   - You should see caches like:
     - `pages`
     - `app-pages`
     - `emergency-pages`
     - `next-static`

#### Step 2: Visit Pages While Online (Desktop)
**Visit all these pages while ONLINE** to cache them:
1. `/home` - Home page
2. `/emergency` - Emergency selection
3. `/emergency/heart-attack` - Specific emergency
4. `/emergency/burns` - Another emergency
5. `/quiz` - Quiz page
6. `/learn` - Learn page
7. `/kit` - Kit page
8. `/contacts` - Contacts page
9. `/share-location` - Share location page

**Wait 10-15 seconds** after visiting all pages for preloading to complete.

#### Step 3: Test Offline Mode (Desktop)
1. **Enable offline mode**:
   - DevTools → Network tab
   - Check "Offline" checkbox

2. **Test navigation**:
   - Click browser refresh (F5) - page should load
   - Navigate to `/emergency` - should load
   - Click any emergency card - should work
   - Navigate back to `/home` - should load

3. **Verify all pages work offline**:
   - `/home` ✅
   - `/emergency` ✅
   - `/emergency/heart-attack` ✅
   - `/quiz` ✅
   - `/learn` ✅
   - `/kit` ✅
   - `/contacts` ✅
   - `/share-location` ✅

#### Step 4: Test Mobile Offline Mode (CRITICAL)
1. **Open DevTools mobile emulation** (Ctrl+Shift+M)

2. **Select a mobile device**:
   - iPhone 14 Pro
   - Samsung Galaxy S20
   - Or use responsive mode with ~375px width

3. **Clear application data** (important for fresh test):
   - DevTools → Application → Storage
   - Click "Clear site data"
   - Refresh page

4. **Revisit all pages while ONLINE** (mobile viewport):
   - Navigate through all pages listed in Step 2
   - Wait 10-15 seconds for cache population

5. **Enable offline mode**:
   - DevTools → Network → Offline checkbox

6. **Test each page in mobile view**:
   
   **Landing Page** (`/`):
   - Refresh (F5)
   - ✅ **EXPECTED**: Page loads with all content visible
   - ❌ **IF NOTHING SHOWS**: Check console for errors

   **Home Page** (`/home`):
   - Navigate from landing page or direct refresh
   - ✅ **EXPECTED**: All cards and content visible

   **Emergency Page** (`/emergency`):
   - Navigate from home or direct refresh
   - ✅ **EXPECTED**: All emergency cards visible and tappable
   - ❌ **BEFORE**: Page was blank on mobile offline

   **Specific Emergency** (`/emergency/heart-attack`):
   - Tap an emergency card
   - ✅ **EXPECTED**: Emergency guidance shows with steps, timer, etc.
   - ❌ **BEFORE**: Page was blank on mobile offline

   **Other Pages** (`/quiz`, `/learn`, `/kit`, `/contacts`, `/share-location`):
   - Navigate to each page
   - Refresh each page in offline mode
   - ✅ **EXPECTED**: All content renders properly
   - ❌ **BEFORE**: These pages showed nothing on mobile offline

---

## Debugging Tips

### If Emergency Cards Still Don't Click:
1. Check browser console for errors
2. Verify JavaScript is enabled
3. Clear browser cache and rebuild: `npm run build`
4. Ensure you're using the production build (`npm start`, not `npm run dev`)

### If Mobile Pages Still Blank Offline:

#### Check Service Worker Registration:
```javascript
// In DevTools Console:
navigator.serviceWorker.getRegistration().then(reg => {
  console.log('SW registered:', !!reg);
  console.log('SW active:', !!reg?.active);
});
```

#### Check Cached Pages:
```javascript
// In DevTools Console:
caches.keys().then(keys => {
  console.log('Cache names:', keys);
  keys.forEach(key => {
    caches.open(key).then(cache => {
      cache.keys().then(reqs => {
        console.log(`${key}:`, reqs.map(r => r.url));
      });
    });
  });
});
```

#### Common Issues:
1. **Service worker not active**:
   - Hard refresh page (Ctrl+Shift+R)
   - Close all tabs and reopen
   - Clear service workers: DevTools → Application → Service Workers → Unregister

2. **Cache not populating**:
   - Ensure you visited pages while ONLINE first
   - Wait for preload completion (check console logs)
   - Some mobile browsers block service workers in private/incognito mode

3. **Pages still blank on mobile**:
   - Check viewport meta tag is present
   - Verify no CSS is hiding content with `display: none` on mobile
   - Check for JavaScript errors in console
   - Try different mobile devices in DevTools emulation

---

## Expected Console Output (Successful)

When everything works correctly, you should see:

```
[PWA] Service Worker ready: http://localhost:3000/
[PWA] Available caches: [
  "pages",
  "app-pages",
  "emergency-pages",
  "next-static",
  "images",
  "google-fonts"
]
[PWA] app-pages contains 8 entries: [
  "http://localhost:3000/emergency",
  "http://localhost:3000/quiz",
  "http://localhost:3000/learn",
  "http://localhost:3000/kit",
  "http://localhost:3000/contacts",
  "http://localhost:3000/share-location",
  "http://localhost:3000/home",
  "http://localhost:3000/"
]
[Preload] Starting page preload for offline cache
[Preload] ✓ /emergency
[Preload] ✓ /home
[Preload] ✓ /emergency/heart-attack
[Preload] ✓ /quiz
[Preload] ✓ /learn
[Preload] ✓ /kit
[Preload] ✓ /contacts
[Preload] ✓ /share-location
[Preload] Complete - all pages cached for offline use
```

---

## Production Deployment Testing

For testing on an actual mobile device:

1. **Build and deploy**:
   ```bash
   npm run build
   npm start
   ```

2. **Find your local IP**:
   ```bash
   ipconfig  # Windows
   # Look for IPv4 Address (usually 192.168.x.x)
   ```

3. **Access from mobile device**:
   - Ensure mobile is on same Wi-Fi network
   - Open browser on mobile
   - Navigate to `http://192.168.x.x:3000` (use your actual IP)

4. **Test all pages while online**

5. **Enable airplane mode on mobile device**

6. **Test all pages offline** - they should all work!

---

## Summary of Changes

### Files Modified:
1. ✅ `src/app/emergency/page.tsx` - Added router navigation
2. ✅ `next.config.ts` - Enhanced mobile caching strategies
3. ✅ `src/hooks/usePagePreload.ts` - Improved page preloading with fetch
4. ✅ `src/components/ClientProviders.tsx` - Added cache debugging

### Key Improvements:
- Emergency cards now properly navigate using Next.js router
- Mobile browsers get explicit cache responses for all pages
- All app pages are preloaded into cache automatically
- Enhanced logging helps diagnose offline issues
- Sequential page loading prevents mobile browser overload

---

## Verification Checklist

### Desktop:
- [ ] Emergency cards are clickable
- [ ] Emergency cards navigate to correct pages
- [ ] All pages work offline after visiting online
- [ ] Service worker registers successfully
- [ ] Page refresh works offline

### Mobile (Chrome DevTools Emulation):
- [ ] Emergency cards are tappable
- [ ] Landing page (`/`) loads offline
- [ ] Home page (`/home`) loads offline
- [ ] Emergency page (`/emergency`) loads offline with all cards visible
- [ ] Emergency detail pages load offline with full content
- [ ] Quiz page (`/quiz`) loads offline
- [ ] Learn page (`/learn`) loads offline
- [ ] Kit page (`/kit`) loads offline
- [ ] Contacts page (`/contacts`) loads offline
- [ ] Share location page (`/share-location`) loads offline
- [ ] No blank pages in offline mode
- [ ] All content renders properly on mobile viewport

### Actual Mobile Device:
- [ ] All above mobile tests pass on real phone
- [ ] Works in airplane mode
- [ ] PWA installs correctly
- [ ] Offline indicator shows when offline

---

## Need Help?

If issues persist after following this guide:
1. Check browser console for specific error messages
2. Verify production build completed without errors
3. Ensure no browser extensions are blocking service workers
4. Try in a different browser (Chrome recommended for PWA)
5. Check if private/incognito mode is preventing service worker registration
