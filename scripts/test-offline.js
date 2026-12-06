/**
 * Offline Functionality Test Script
 * 
 * Tests that the production build is properly configured for offline use.
 * Run after building: npm run build && node scripts/test-offline.js
 */

/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');

console.log('🔍 Testing Offline Configuration...\n');

let errors = 0;
let warnings = 0;

// Test 1: Check if service worker file exists
console.log('Test 1: Service Worker File');
const swPath = path.join(process.cwd(), 'public', 'sw.js');
if (fs.existsSync(swPath)) {
  const content = fs.readFileSync(swPath, 'utf-8');
  console.log('✅ Service worker exists at public/sw.js');
  
  // Check for expected content
  if (content.includes('PRECACHE_URLS')) {
    console.log('✅ Service worker has precache configuration');
  } else {
    console.log('⚠️ Warning: Service worker missing PRECACHE_URLS');
    warnings++;
  }
  
  // Count precached URLs
  const precacheMatch = content.match(/PRECACHE_URLS\s*=\s*\[([\s\S]*?)\]/);
  if (precacheMatch) {
    const urls = precacheMatch[1].split('\n').filter(line => line.includes('/')).length;
    console.log(`✅ Precaching ${urls} pages`);
    
    // Check for all emergency scenarios
    const emergencyTypes = [
      'snake-bite', 'burns', 'heatstroke', 'fractures', 'bleeding',
      'fainting', 'fatigue', 'dehydration', 'heart-attack', 'choking',
      'electric-shock', 'drowning', 'stroke', 'seizures'
    ];
    
    const missingEmergencies = emergencyTypes.filter(type => 
      !content.includes(`/emergency/${type}`)
    );
    
    if (missingEmergencies.length === 0) {
      console.log('✅ All 14 emergency scenarios are precached');
    } else {
      console.log(`❌ Missing emergency scenarios: ${missingEmergencies.join(', ')}`);
      errors++;
    }
  }
} else {
  console.log('❌ Service worker not found at public/sw.js');
  errors++;
}

console.log('');

// Test 2: Check ServiceWorkerRegistration component
console.log('Test 2: Service Worker Registration Component');
const swRegPath = path.join(process.cwd(), 'src', 'components', 'ServiceWorkerRegistration.tsx');
if (fs.existsSync(swRegPath)) {
  const content = fs.readFileSync(swRegPath, 'utf-8');
  console.log('✅ ServiceWorkerRegistration.tsx exists');
  
  if (content.includes("register('/sw.js'")) {
    console.log('✅ Registers /sw.js correctly');
  } else {
    console.log('❌ Service worker registration path incorrect');
    errors++;
  }
} else {
  console.log('❌ ServiceWorkerRegistration.tsx not found');
  errors++;
}

console.log('');

// Test 3: Check layout integration
console.log('Test 3: Layout Integration');
const layoutPath = path.join(process.cwd(), 'src', 'app', 'layout.tsx');
if (fs.existsSync(layoutPath)) {
  const content = fs.readFileSync(layoutPath, 'utf-8');
  
  if (content.includes('ServiceWorkerRegistration')) {
    console.log('✅ ServiceWorkerRegistration imported in layout');
    
    if (content.includes('<ServiceWorkerRegistration')) {
      console.log('✅ ServiceWorkerRegistration component rendered');
    } else {
      console.log('❌ ServiceWorkerRegistration not rendered in layout');
      errors++;
    }
  } else {
    console.log('❌ ServiceWorkerRegistration not imported in layout');
    errors++;
  }
} else {
  console.log('❌ layout.tsx not found');
  errors++;
}

console.log('');

// Test 4: Check emergency route configuration
console.log('Test 4: Emergency Route Configuration');
const emergencyPagePath = path.join(process.cwd(), 'src', 'app', 'emergency', '[type]', 'page.tsx');
if (fs.existsSync(emergencyPagePath)) {
  const content = fs.readFileSync(emergencyPagePath, 'utf-8');
  console.log('✅ Emergency dynamic route exists');
  
  if (content.includes('generateStaticParams')) {
    console.log('✅ generateStaticParams() defined');
  } else {
    console.log('⚠️ Warning: generateStaticParams() not found');
    warnings++;
  }
  
  if (content.includes('force-static') || content.includes("'force-static'")) {
    console.log('✅ Dynamic route forced to static generation');
  } else {
    console.log('⚠️ Warning: Route may not be fully static');
    warnings++;
  }
} else {
  console.log('❌ Emergency route page.tsx not found');
  errors++;
}

console.log('');

// Test 5: Check for offline fallback page
console.log('Test 5: Offline Fallback Page');
const offlinePath = path.join(process.cwd(), 'src', 'app', '_offline', 'page.tsx');
if (fs.existsSync(offlinePath)) {
  console.log('✅ Offline fallback page exists at /_offline');
} else {
  console.log('⚠️ Warning: No offline fallback page');
  warnings++;
}

console.log('');

// Test 6: Check next.config.ts
console.log('Test 6: Next.js Configuration');
const nextConfigPath = path.join(process.cwd(), 'next.config.ts');
if (fs.existsSync(nextConfigPath)) {
  const content = fs.readFileSync(nextConfigPath, 'utf-8');
  
  if (content.includes('withPWA') || content.includes('@ducanh2912/next-pwa')) {
    console.log('⚠️ Warning: Old PWA plugin still in config (may conflict)');
    warnings++;
  } else {
    console.log('✅ No conflicting PWA plugins in config');
  }
  
  if (content.includes('output:') && content.includes('export')) {
    console.log('✅ Static export enabled');
  } else {
    console.log('ℹ️ Static export not configured (optional)');
  }
} else {
  console.log('⚠️ Warning: next.config.ts not found');
  warnings++;
}

console.log('');
console.log('═'.repeat(50));
console.log('📊 Test Summary:');
console.log(`   Errors: ${errors}`);
console.log(`   Warnings: ${warnings}`);

if (errors === 0 && warnings === 0) {
  console.log('\n✨ All tests passed! Offline functionality should work correctly.');
  console.log('\n📋 Next Steps:');
  console.log('   1. Build the app: npm run build');
  console.log('   2. Start production server: npm start');
  console.log('   3. Open http://localhost:3000');
  console.log('   4. Check DevTools > Application > Service Workers');
  console.log('   5. Enable offline mode and test navigation');
} else if (errors === 0) {
  console.log('\n⚠️ Tests passed with warnings. Review issues above.');
  process.exit(0);
} else {
  console.log('\n❌ Tests failed. Fix errors above before testing offline functionality.');
  process.exit(1);
}
