/**
 * Input Sanitization Utilities
 * 
 * Security utilities for sanitizing user input to prevent:
 * - XSS (Cross-Site Scripting) attacks
 * - HTML injection  
 * - Script injection
 * - SQL injection patterns (though we don't use SQL)
 */

/**
 * Sanitize text input by escaping HTML characters
 */
export function sanitizeText(input: string): string {
  if (typeof input !== 'string') return '';
  
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#x27;',
    '/': '&#x2F;',
  };
  
  const reg = /[&<>"'/]/ig;
  return input.replace(reg, (match) => map[match]);
}

/**
 * Sanitize phone number - remove all non-digit characters except +
 */
export function sanitizePhoneNumber(phone: string): string {
  if (typeof phone !== 'string') return '';
  return phone.replace(/[^\d+]/g, '');
}

/**
 * Validate and sanitize email address
 */
export function sanitizeEmail(email: string): string {
  if (typeof email !== 'string') return '';
  
  // Basic email format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const trimmed = email.trim().toLowerCase();
  
  return emailRegex.test(trimmed) ? trimmed : '';
}

/**
 * Sanitize name input (letters, spaces, hyphens, apostrophes only)
 */
export function sanitizeName(name: string): string {
  if (typeof name !== 'string') return '';
  
  // Allow letters (any language), spaces, hyphens, apostrophes
  return name
    .replace(/[^a-zA-Z\u00C0-\u024F\u1E00-\u1EFF\s\-']/g, '')
    .trim()
    .slice(0, 100); // Max 100 characters
}

/**
 * Sanitize URL to prevent javascript: and data: URIs
 */
export function sanitizeUrl(url: string): string {
  if (typeof url !== 'string') return '';
  
  const trimmed = url.trim().toLowerCase();
  
  // Block dangerous protocols
  const dangerousProtocols = ['javascript:', 'data:', 'vbscript:', 'file:'];
  if (dangerousProtocols.some((protocol) => trimmed.startsWith(protocol))) {
    return '';
  }
  
  // Only allow http, https, tel, mailto, and relative URLs
  const allowedProtocols = ['http://', 'https://', 'tel:', 'mailto:', '/'];
  const isAllowed = allowedProtocols.some((protocol) => trimmed.startsWith(protocol));
  
  return isAllowed ? url.trim() : '';
}

/**
 * Validate and sanitize coordinates
 */
export function sanitizeCoordinates(lat: number, lng: number): { latitude: number; longitude: number } | null {
  const latitude = parseFloat(String(lat));
  const longitude = parseFloat(String(lng));
  
  // Validate ranges
  const isValidLat = !isNaN(latitude) && latitude >= -90 && latitude <= 90;
  const isValidLng = !isNaN(longitude) && longitude >= -180 && longitude <= 180;
  
  if (!isValidLat || !isValidLng) {
    return null;
  }
  
  return {
    latitude: Math.round(latitude * 1000000) / 1000000, // 6 decimal places
    longitude: Math.round(longitude * 1000000) / 1000000,
  };
}

/**
 * Strip all HTML tags from string
 */
export function stripHtml(html: string): string {
  if (typeof html !== 'string') return '';
  return html.replace(/<[^>]*>/g, '');
}

/**
 * Truncate string safely (doesn't break in middle of word)
 */
export function truncateText(text: string, maxLength: number): string {
  if (typeof text !== 'string') return '';
  if (text.length <= maxLength) return text;
  
  const truncated = text.slice(0, maxLength);
  const lastSpace = truncated.lastIndexOf(' ');
  
  return lastSpace > 0
    ? truncated.slice(0, lastSpace) + '...'
    : truncated + '...';
}

/**
 * Validate and sanitize JSON string
 */
export function sanitizeJson(jsonString: string): unknown {
  try {
    return JSON.parse(jsonString);
  } catch {
    return null;
  }
}

/**
 * Remove dangerous characters from localStorage keys
 */
export function sanitizeStorageKey(key: string): string {
  if (typeof key !== 'string') return '';
  // Only allow alphanumeric, underscore, hyphen
  return key.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 50);
}

/**
 * Comprehensive input sanitizer for contact forms
 */
export function sanitizeContactInput(input: {
  name?: string;
  phone?: string;
  email?: string;
  relationship?: string;
}) {
  return {
    name: input.name ? sanitizeName(input.name) : '',
    phone: input.phone ? sanitizePhoneNumber(input.phone) : '',
    email: input.email ? sanitizeEmail(input.email) : '',
    relationship: input.relationship ? sanitizeName(input.relationship) : '',
  };
}

export default {
  sanitizeText,
  sanitizePhoneNumber,
  sanitizeEmail,
  sanitizeName,
  sanitizeUrl,
  sanitizeCoordinates,
  stripHtml,
  truncateText,
  sanitizeJson,
  sanitizeStorageKey,
  sanitizeContactInput,
};
