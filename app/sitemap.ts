import type { MetadataRoute } from 'next';

const baseUrl = 'https://almita.ru';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['/', '/services', '/pricing', '/about', '/gallery', '/reviews', '/promotions', '/contacts', '/blog'];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '/' ? 'daily' : 'weekly',
    priority: route === '/' ? 1 : 0.7,
  }));
}
