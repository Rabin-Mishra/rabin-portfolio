import { client } from "@/sanity/lib/client";
import { getEducation } from "@/sanity/lib/queries";
import { ABOUT_DEFAULTS } from "@/lib/constants";
import { EducationTimelineClient } from "./EducationTimelineClient";
import { SanityEducation, SanitySiteConfig } from "@/lib/types";
import { logoUrlForImage } from "@/sanity/lib/image";

export async function EducationTimeline({ config }: { config?: SanitySiteConfig | null }) {
  const educations = await client.fetch<SanityEducation[]>(getEducation);
  
  const educationsWithUrls = educations.map((edu) => ({
    ...edu,
    logoUrl: logoUrlForImage(edu.institutionLogo),
  }));

  return (
    <EducationTimelineClient
      educations={educationsWithUrls}
      heading={config?.educationHeading || ABOUT_DEFAULTS.educationHeading}
      intro={config?.educationIntro}
    />
  );
}
