import type { PortableTextValue } from "./portableText";

export interface SanityProject {
  id: string;
  title: string;
  slug: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  coverImage: any;
  featured: boolean;
  order: number;
}

export interface SanityPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: any;
  category: SanityCategory;
  tags: string[];
  publishedAt: string;
  body: PortableTextValue;
  htmlFileUrl?: string;
  readTime: number;
  relatedPosts: SanityPost[];
}

export interface SanityCategory {
  id?: string;
  title: string;
  slug: string;
  color: string;
}

export interface SanityBlogCategory extends SanityCategory {
  id: string;
  description?: string;
  postCount: number;
}

export interface SanityAuthor {
  id: string;
  name: string;
  image: any;
  bio: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Skill {
  name: string;
  icon: string;
  iconUrl?: string;
  category: string;
}

export interface Certificate {
  name: string;
  issuer: string;
  issuedDate: string;
  credentialId?: string;
  credentialUrl?: string;
}

export interface SanityEducation {
  _id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  gpa?: number;
  description?: string;
  institutionLogo?: any;
  logoUrl?: string;
  websiteUrl?: string;
}

export interface SanityCertification {
  _id: string;
  name: string;
  issuer: string;
  issuedDate: string;
  credentialId?: string;
  credentialUrl?: string;
  category: string;
  certificateImage?: any;
}

export interface SanitySkill {
  _id: string;
  name: string;
  category: string;
  proficiencyLevel?: number;
  icon?: string;
  uploadedIcon?: any;
}

export interface SanityStat {
  value: string;
  suffix?: string;
  label: string;
}

export interface SanitySiteConfig {
  _id: string;
  ownerName?: string;
  tagline?: string;
  shortBio?: string;
  longBio?: any[];
  email?: string;
  phone?: string;
  location?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  domain?: string;
  metaDescription?: string;
  profileImage?: any;
  ogImage?: any;
  resumeFileUrl?: string;
  roles?: string[];
  terminalLines?: string[];
  stats?: SanityStat[];
  contactHeadline?: string;
  contactDescription?: string;
  projectsTitle?: string;
  projectsDescription?: string;
  blogTitle?: string;
  blogDescription?: string;
  aboutHeading?: string;
  skillsHeading?: string;
  skillsIntro?: string;
  experienceHeading?: string;
  experienceIntro?: string;
  educationHeading?: string;
  educationIntro?: string;
  certificationsHeading?: string;
  certificationsIntro?: string;
  resumeHeading?: string;
  resumeIntro?: string;
  credlyUrl?: string;
  techStackHeading?: string;
  techStackIntro?: string;
  featuredProjectsHeading?: string;
  featuredProjectsIntro?: string;
  latestPostsHeading?: string;
  latestPostsIntro?: string;
  featuredPublicationsHeading?: string;
  featuredPublicationsIntro?: string;
  publicationsLabel?: string;
  publicationsTitle?: string;
  publicationsDescription?: string;
  publicationsTile1Title?: string;
  publicationsTile1Text?: string;
  publicationsTile2Title?: string;
  publicationsTile2Text?: string;
  blogLabel?: string;
  blogTile1Title?: string;
  blogTile1Text?: string;
  blogTile2Title?: string;
  blogTile2Text?: string;
  authorCardLabel?: string;
  authorCardRole?: string;
  authorCardBio?: string;
  homeMetaDescription?: string;
  aboutMetaDescription?: string;
  projectsMetaDescription?: string;
  publicationsMetaDescription?: string;
  blogMetaDescription?: string;
  contactMetaDescription?: string;
}

export interface SanityWorkExperience {
  _id: string;
  company: string;
  role: string;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  description?: string;
  techUsed?: string[];
  location?: string;
  logo?: any;
  logoUrl?: string;
  websiteUrl?: string;
  order?: number;
}

export interface SanityPublication {
  _id: string;
  title: string;
  slug: string;
  authors: string;
  venue: string;
  publishedDate: string;
  abstract?: string;
  paperUrl?: string;
  pdfFileUrl?: string;
  featured: boolean;
  order: number;
}
