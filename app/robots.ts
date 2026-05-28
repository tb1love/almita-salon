import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://almita.ru/sitemap.xml',
    host: 'https://almita.ru',
  };
}
