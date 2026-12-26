import { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { StatsBar } from "@/components/home/StatsBar";
import { TechStackSection } from "@/components/home/TechStackSection";
import { FeaturedProjectsSection } from "@/components/home/FeaturedProjectsSection";
import { LatestPostsSection } from "@/components/home/LatestPostsSection";
import { PublicationsSection } from "@/components/home/PublicationsSection";
import { client, getClient } from "@/sanity/lib/client";
import { getSiteConfig, getSkills } from "@/sanity/lib/queries";
import { pageText } from "@/lib/pageText";
import { SanitySiteConfig, SanitySkill } from "@/lib/types";

// Refresh from Sanity at most every 5 minutes; the /api/revalidate webhook does it at once.
export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const config = await client.fetch<SanitySiteConfig | null>(getSiteConfig);

  return {
    title: "DevOps & Cloud Infrastructure Portfolio",
    description: pageText(config, "homeMetaDescription"),
    alternates: { canonical: "/" },
  };
}

export default async function HomePage() {
  const dynamicClient = await getClient();
  const [config, skills] = await Promise.all([
    dynamicClient.fetch<SanitySiteConfig | null>(getSiteConfig),
    dynamicClient.fetch<SanitySkill[] | null>(getSkills),
  ]);

  return (
    <>
      <HeroSection config={config} resumeUrl={config?.resumeFileUrl} />
      <StatsBar stats={config?.stats} />
      <TechStackSection skills={skills} config={config} />
      <FeaturedProjectsSection config={config} />
      <LatestPostsSection config={config} />
      <PublicationsSection config={config} />
    </>
  );
}
