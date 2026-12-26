import { MetadataRoute } from 'next';
import { client } from '@/sanity/lib/client';

// Refresh from Sanity at most every 5 minutes; the /api/revalidate webhook does it at once.
export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://rabinmishra.com.np';

  type Entry = { slug: string; _updatedAt: string };
  const { posts, projects } = await client.fetch<{ posts: Entry[]; projects: Entry[] }>(`{
    "posts": *[_type == "post" && defined(slug.current)] { "slug": slug.current, _updatedAt },
    "projects": *[_type == "project" && defined(slug.current)] { "slug": slug.current, _updatedAt }
  }`);

  // No lastModified here: these pages have no single edit date to report.
  const staticRoutes = [
    '',
    '/about',
    '/projects',
    '/publications',
    '/blog',
    '/contact',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const contentRoutes = (section: string, entries: Entry[]) =>
    entries.map(({ slug, _updatedAt }) => ({
      url: `${baseUrl}/${section}/${slug}`,
      lastModified: _updatedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }));

  return [
    ...staticRoutes,
    ...contentRoutes('projects', projects),
    ...contentRoutes('blog', posts),
  ];
}
