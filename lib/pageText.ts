import type { SanitySiteConfig } from "./types";

/**
 * Text shown until the Site Configuration field with the same name is filled in Studio.
 * The same values appear in grey inside the empty Studio fields.
 */
export const PAGE_TEXT_DEFAULTS = {
  // Home page
  techStackHeading: "Tools & Technologies",
  techStackIntro: "My core arsenal for building, deploying, and managing modern infrastructure.",
  featuredProjectsHeading: "Featured Projects",
  featuredProjectsIntro:
    "Real-world implementation of cloud platforms, CI/CD, and scalable architectures.",
  latestPostsHeading: "Latest from the Blog",
  latestPostsIntro: "Insights, tutorials, and practical guides on DevOps and Cloud.",
  featuredPublicationsHeading: "Featured Publications",
  featuredPublicationsIntro:
    "Research papers, academic publications, and technical documents I have authored or co-authored.",
};

export type PageTextKey = keyof typeof PAGE_TEXT_DEFAULTS;

/** The text from Studio, or the default when the field is empty. */
export function pageText(config: SanitySiteConfig | null | undefined, key: PageTextKey): string {
  return config?.[key]?.trim() || PAGE_TEXT_DEFAULTS[key];
}
