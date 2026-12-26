import { client } from "@/sanity/lib/client";
import { getSkills } from "@/sanity/lib/queries";
import { ABOUT_DEFAULTS } from "@/lib/constants";
import { SkillsGridClient } from "./SkillsGridClient";
import { SanitySiteConfig, SanitySkill } from "@/lib/types";

export async function SkillsGrid({ config }: { config?: SanitySiteConfig | null }) {
  const skills = await client.fetch<SanitySkill[]>(getSkills);
  return (
    <SkillsGridClient
      skills={skills}
      heading={config?.skillsHeading || ABOUT_DEFAULTS.skillsHeading}
      intro={config?.skillsIntro || ABOUT_DEFAULTS.skillsIntro}
    />
  );
}
