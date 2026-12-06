/**
 * Icon Generation Script
 * 
 * This script helps generate PWA icons from the SVG source.
 * 
 * To generate icons:
 * 1. Install sharp: npm install sharp
 * 2. Run this script: node scripts/generate-icons.js
 * 
 * Or use an online tool like:
 * - https://favicon.io/favicon-converter/
 * - https://realfavicongenerator.net/
 * - https://www.pwabuilder.com/imageGenerator
 */

/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs'); // eslint-disable-line @typescript-eslint/no-unused-vars
const path = require('path'); // eslint-disable-line @typescript-eslint/no-unused-vars

// Icon sizes needed for PWA
const sizes = [72, 96, 128, 144, 152, 192, 384, 512];

console.log('Icon sizes needed for PWA:');
sizes.forEach(size => {
  console.log(`- icon-${size}x${size}.png`);
});

console.log('\nAdditional icons:');
console.log('- apple-touch-icon.png (180x180)');
console.log('- favicon-32x32.png');
console.log('- favicon-16x16.png');
console.log('- favicon.ico');
console.log('- shortcut-emergency.png (192x192)');
console.log('- shortcut-contacts.png (192x192)');

console.log('\n');
console.log('To generate these icons:');
console.log('1. Use the SVG at public/icons/icon.svg as source');
console.log('2. Convert using an online generator or sharp library');
console.log('3. Place generated files in public/icons/');
