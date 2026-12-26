import { AboutHero } from "@/components/about/AboutHero";
import { SkillsGrid } from "@/components/about/SkillsGrid";
import { WorkExperienceTimeline } from "@/components/about/WorkExperienceTimeline";
import { EducationTimeline } from "@/components/about/EducationTimeline";
import { CertificationsSection } from "@/components/about/CertificationsSection";
import { ResumeDownloadSection } from "@/components/about/ResumeDownloadSection";
import { client } from "@/sanity/lib/client";
import { getSiteConfig } from "@/sanity/lib/queries";
import { ABOUT_DEFAULTS } from "@/lib/constants";
import { SanitySiteConfig } from "@/lib/types";

// Refresh from Sanity at most every 5 minutes; the /api/revalidate webhook does it at once.
export const revalidate = 300;

export const metadata = {
  title: "About Rabin Mishra",
  description: "Learn more about Rabin Mishra, an IT Engineer and DevOps enthusiast with 18+ certifications and a proven track record. Based in Kathmandu, Nepal.",
};

export default async function AboutPage() {
  const config = await client.fetch<SanitySiteConfig | null>(getSiteConfig);

  return (
    <>
      <AboutHero config={config} />
      <SkillsGrid config={config} />
      <WorkExperienceTimeline config={config} />
      <EducationTimeline config={config} />
      <CertificationsSection config={config} />
      <ResumeDownloadSection
        resumeUrl={config?.resumeFileUrl}
        heading={config?.resumeHeading || ABOUT_DEFAULTS.resumeHeading}
        intro={config?.resumeIntro || ABOUT_DEFAULTS.resumeIntro}
      />
    </>
  );
}
