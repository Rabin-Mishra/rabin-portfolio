import { Metadata } from "next";
import { Suspense } from "react";
import { client } from "@/sanity/lib/client";
import { pageText } from "@/lib/pageText";
import { SanityBlogCategory, SanityPost, SanitySiteConfig } from "@/lib/types";
import { BlogSearch } from "@/components/blog/BlogSearch";
import { CategoryFilter } from "@/components/blog/CategoryFilter";
import { BlogList } from "@/components/blog/BlogList";
import { getBlogCategories, getSiteConfig } from "@/sanity/lib/queries";

// Refresh from Sanity at most every 5 minutes; the /api/revalidate webhook does it at once.
export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const config = await client.fetch<SanitySiteConfig | null>(getSiteConfig);

  return {
    title: "DevOps & Cloud Blog",
    alternates: { canonical: "/blog" },
    description: pageText(config, "blogMetaDescription"),
  };
}

const getAllPostsQuery = `*[_type == "post"] | order(publishedAt desc) {
  "id": _id, title, "slug": slug.current, excerpt, publishedAt, readTime, coverImage, tags,
  category->{title, "slug": slug.current, color}
}`;

export default async function BlogPage() {
  const [posts, categories, config] = await Promise.all([
    client.fetch<SanityPost[]>(getAllPostsQuery),
    client.fetch<SanityBlogCategory[]>(getBlogCategories),
    client.fetch<SanitySiteConfig | null>(getSiteConfig),
  ]);

  const blogTitle = config?.blogTitle ?? "Essays on cloud systems, automation, and the craft behind reliable delivery.";
  const blogDescription = config?.blogDescription ?? "Practical DevOps notes, infrastructure breakdowns, and build logs from real projects, shaped into articles that are easier to read and revisit.";

  return (
    <div className="w-full">
      <section className="w-full border-b border-border/70 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.14),transparent_34%),linear-gradient(180deg,rgba(248,250,252,0.9),rgba(255,255,255,0.82))]">
        <div className="mx-auto max-w-[1500px] px-4 py-16 md:px-8 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-end">
            <div className="max-w-4xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-textMuted">
                {pageText(config, "blogLabel")}
              </p>
              <h1 className="font-editorial text-4xl font-semibold tracking-[-0.04em] text-textPrimary md:text-6xl">
                {blogTitle}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-textMuted md:text-lg">
                {blogDescription}
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              <div className="rounded-2xl border border-border/70 bg-background/80 px-4 py-4 backdrop-blur">
                <div className="text-2xl font-bold text-textPrimary">{posts.length}</div>
                <div className="mt-1 text-sm text-textMuted">Published posts</div>
              </div>
              <div className="rounded-2xl border border-border/70 bg-background/80 px-4 py-4 backdrop-blur">
                <div className="text-2xl font-bold text-textPrimary">{pageText(config, "blogTile1Title")}</div>
                <div className="mt-1 text-sm text-textMuted">{pageText(config, "blogTile1Text")}</div>
              </div>
              <div className="rounded-2xl border border-border/70 bg-background/80 px-4 py-4 backdrop-blur">
                <div className="text-2xl font-bold text-textPrimary">{pageText(config, "blogTile2Title")}</div>
                <div className="mt-1 text-sm text-textMuted">{pageText(config, "blogTile2Text")}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1500px] px-4 py-12 md:px-8">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <Suspense fallback={<div className="h-10 w-full md:w-96 bg-surface animate-pulse rounded-full" />}>
            <CategoryFilter categories={categories} totalPosts={posts.length} />
          </Suspense>
          <Suspense fallback={<div className="h-10 w-full max-w-sm bg-surface animate-pulse rounded-full" />}>
            <BlogSearch />
          </Suspense>
        </div>

        <Suspense fallback={<div className="py-20 text-center animate-pulse">Loading posts...</div>}>
          <BlogList posts={posts} categories={categories} />
        </Suspense>
      </div>
    </div>
  );
}
