import { client } from "@/sanity/lib/client";
import { getWorkExperience } from "@/sanity/lib/queries";
import { ABOUT_DEFAULTS } from "@/lib/constants";
import { WorkExperienceTimelineClient } from "./WorkExperienceTimelineClient";
import { SanitySiteConfig, SanityWorkExperience } from "@/lib/types";
import { logoUrlForImage } from "@/sanity/lib/image";

export async function WorkExperienceTimeline({ config }: { config?: SanitySiteConfig | null }) {
  const experiences = await client.fetch<SanityWorkExperience[]>(getWorkExperience);

  if (!experiences?.length) return null;

  const experiencesWithUrls = experiences.map((experience) => ({
    ...experience,
    logoUrl: logoUrlForImage(experience.logo),
  }));

  return (
    <WorkExperienceTimelineClient
      experiences={experiencesWithUrls}
      heading={config?.experienceHeading || ABOUT_DEFAULTS.experienceHeading}
      intro={config?.experienceIntro}
    />
  );
}
