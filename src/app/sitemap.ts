import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://first-aid-help.app';
  const currentDate = new Date();

  // Static pages
  const routes = [
    '',
    '/home',
    '/emergency',
    '/quiz',
    '/contacts',
    '/settings',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: currentDate,
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  // Emergency pages
  const emergencies = [
    'snake-bite',
    'burns',
    'heatstroke',
    'fractures',
    'choking',
    'heart-attack',
    'drowning',
    'electric-shock',
  ].map((emergency) => ({
    url: `${baseUrl}/emergency/${emergency}`,
    lastModified: currentDate,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  return [...routes, ...emergencies];
}
