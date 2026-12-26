import { MetadataRoute } from 'next';
import { client } from '@/sanity/lib/client';

// Refresh from Sanity at most every 5 minutes; the /api/revalidate webhook does it at once.
export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://rabinmishra.com.np';

  const posts = await client.fetch<string[]>(`*[_type == "post"].slug.current`);
  
  const staticRoutes = [
    '',
    '/about',
    '/projects',
    '/blog',
    '/contact',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const postRoutes = posts.map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...postRoutes];
}
