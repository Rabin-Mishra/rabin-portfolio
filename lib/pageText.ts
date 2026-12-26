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

  // Publications page
  publicationsLabel: "Research",
  publicationsTitle: "Academic Papers & Publications",
  publicationsDescription:
    "Explore my academic research, technical publications, and study papers covering MLOps pipelines, containerized system architectures, and network automation.",
  publicationsTile1Title: "IEEE & More",
  publicationsTile1Text: "Indexed Venues",
  publicationsTile2Title: "Open",
  publicationsTile2Text: "PDFs Verifiable",

  // Blog page
  blogLabel: "Publication",
  blogTile1Title: "Medium",
  blogTile1Text: "Editorial reading feel",
  blogTile2Title: "Sanity",
  blogTile2Text: "Markdown-friendly workflow",

  // Author card under blog posts
  authorCardLabel: "About the author",
  authorCardRole: "IT Engineer and DevOps-focused builder",
  authorCardBio:
    "I write about resilient infrastructure, practical automation, and the lessons that come from shipping systems in the real world. The goal is simple: make complex implementation details feel approachable and useful.",

  // Search result descriptions (the About page builds its own from the data)
  homeMetaDescription:
    "Fresh BE IT graduate passionate about automating infrastructure and cloud systems. Based in Kathmandu, Nepal.",
  projectsMetaDescription:
    "Explore my latest cloud infrastructure, CI/CD pipelines, and software development projects.",
  publicationsMetaDescription:
    "Browse academic research papers, publications, and technical documents authored or co-authored by Rabin Mishra.",
  blogMetaDescription:
    "Read my latest articles, tutorials, and insights on AWS, Docker, Kubernetes, Terraform, and DevOps best practices.",
  contactMetaDescription:
    "Get in touch for DevOps roles, freelance projects, technical collaborations, or just to say hi.",
};

export type PageTextKey = keyof typeof PAGE_TEXT_DEFAULTS;

/** The text from Studio, or the default when the field is empty. */
export function pageText(config: SanitySiteConfig | null | undefined, key: PageTextKey): string {
  return config?.[key]?.trim() || PAGE_TEXT_DEFAULTS[key];
}
