import { Metadata } from "next";
import { Suspense } from "react";
import { client } from "@/sanity/lib/client";
import { pageText } from "@/lib/pageText";
import { SanityPublication, SanitySiteConfig } from "@/lib/types";
import { PublicationsList } from "@/components/publications/PublicationsList";
import { getAllPublications, getSiteConfig } from "@/sanity/lib/queries";

// Refresh from Sanity at most every 5 minutes; the /api/revalidate webhook does it at once.
export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const config = await client.fetch<SanitySiteConfig | null>(getSiteConfig);

  return {
    title: "Publications",
    alternates: { canonical: "/publications" },
    description: pageText(config, "publicationsMetaDescription"),
  };
}

export default async function PublicationsPage() {
  const [publications, config] = await Promise.all([
    client.fetch<SanityPublication[]>(getAllPublications),
    client.fetch<SanitySiteConfig | null>(getSiteConfig),
  ]);

  return (
    <div className="mx-auto max-w-[1500px] px-4 py-12 md:px-8 lg:py-20">
      <section className="mb-10 overflow-hidden rounded-[32px] border border-border/70 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.14),transparent_34%),linear-gradient(180deg,rgba(248,250,252,0.9),rgba(255,255,255,0.82))] px-6 py-8 shadow-[0_28px_90px_-60px_rgba(15,23,42,0.45)] md:px-10 md:py-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-end">
          <div className="max-w-4xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-textMuted">
              {pageText(config, "publicationsLabel")}
            </p>
            <h1 className="font-editorial text-4xl font-semibold tracking-[-0.04em] text-textPrimary md:text-6xl">
              {pageText(config, "publicationsTitle")}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-textMuted md:text-lg">
              {pageText(config, "publicationsDescription")}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            <div className="rounded-2xl border border-border/70 bg-background/80 px-4 py-4 backdrop-blur">
              <div className="text-2xl font-bold text-textPrimary">{publications.length}</div>
              <div className="mt-1 text-sm text-textMuted">Total Papers</div>
            </div>
            <div className="rounded-2xl border border-border/70 bg-background/80 px-4 py-4 backdrop-blur">
              <div className="text-2xl font-bold text-textPrimary">{pageText(config, "publicationsTile1Title")}</div>
              <div className="mt-1 text-sm text-textMuted">{pageText(config, "publicationsTile1Text")}</div>
            </div>
            <div className="rounded-2xl border border-border/70 bg-background/80 px-4 py-4 backdrop-blur">
              <div className="text-2xl font-bold text-textPrimary">{pageText(config, "publicationsTile2Title")}</div>
              <div className="mt-1 text-sm text-textMuted">{pageText(config, "publicationsTile2Text")}</div>
            </div>
          </div>
        </div>
      </section>

      <Suspense fallback={<div className="py-20 text-center animate-pulse text-textMuted">Loading publications...</div>}>
        <PublicationsList publications={publications} />
      </Suspense>
    </div>
  );
}
