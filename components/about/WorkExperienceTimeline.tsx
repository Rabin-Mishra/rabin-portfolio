import { client } from "@/sanity/lib/client";
import { getWorkExperience } from "@/sanity/lib/queries";
import { WorkExperienceTimelineClient } from "./WorkExperienceTimelineClient";
import { SanityWorkExperience } from "@/lib/types";
import { logoUrlForImage } from "@/sanity/lib/image";

export async function WorkExperienceTimeline() {
  const experiences = await client.fetch<SanityWorkExperience[]>(getWorkExperience);

  if (!experiences?.length) return null;

  const experiencesWithUrls = experiences.map((experience) => ({
    ...experience,
    logoUrl: logoUrlForImage(experience.logo),
  }));

  return <WorkExperienceTimelineClient experiences={experiencesWithUrls} />;
}
