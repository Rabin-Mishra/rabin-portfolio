import { groq } from "next-sanity";

export const getAllPosts = groq`
  *[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
    "id": _id,
    title,
    "slug": slug.current,
    excerpt,
    coverImage,
    category->{
      title,
      "slug": slug.current,
      color
    },
    tags,
    publishedAt,
    body,
    readTime
  }
`;

export const getLatestPosts = (limit: number) => groq`
  *[_type == "post" && defined(slug.current)] | order(publishedAt desc)[0...${limit}] {
    "id": _id,
    title,
    "slug": slug.current,
    excerpt,
    coverImage,
    category->{
      title,
      "slug": slug.current,
      color
    },
    tags,
    publishedAt,
    readTime
  }
`;

export const getPostBySlug = groq`
  *[_type == "post" && slug.current == $slug][0] {
    "id": _id,
    title,
    "slug": slug.current,
    excerpt,
    coverImage,
    category->{
      "id": _id,
      title,
      "slug": slug.current,
      color
    },
    tags,
    publishedAt,
    body[]{
      ...,
      _type == "image" => {
        ...,
        "imageUrl": asset->url,
        "dimensions": asset->metadata.dimensions,
        alt,
        caption
      }
    },
    readTime,
    "htmlFileUrl": htmlFile.asset->url,
    "relatedPosts": *[_type == "post" && _id != ^._id && category._ref == ^.category._ref] | order(publishedAt desc)[0...3] {
      "id": _id,
      title,
      "slug": slug.current,
      excerpt,
      coverImage,
      publishedAt
    }
  }
`;

export const getAllProjects = groq`
  *[_type == "project"] | order(order asc) {
    "id": _id,
    title,
    "slug": slug.current,
    description,
    techStack,
    githubUrl,
    liveUrl,
    coverImage,
    featured,
    order
  }
`;

export const getFeaturedProjects = groq`
  *[_type == "project" && featured == true] | order(order asc)[0...4] {
    "id": _id,
    title,
    "slug": slug.current,
    description,
    techStack,
    githubUrl,
    liveUrl,
    coverImage,
    featured,
    order
  }
`;

export const getPostsByCategory = groq`
  *[_type == "post" && category->slug.current == $category] | order(publishedAt desc) {
    "id": _id,
    title,
    "slug": slug.current,
    excerpt,
    coverImage,
    category->{
      title,
      "slug": slug.current,
      color
    },
    tags,
    publishedAt,
    readTime
  }
`;

export const getAllCategories = groq`
  *[_type == "category"] {
    "id": _id,
    title,
    "slug": slug.current,
    color
  }
`;

/** Categories that have at least one published post, in button order. */
export const getBlogCategories = groq`
  *[_type == "category" && count(*[_type == "post" && category._ref == ^._id]) > 0]
    | order(coalesce(order, 9999) asc, lower(title) asc) {
    "id": _id,
    title,
    "slug": slug.current,
    color,
    description,
    "postCount": count(*[_type == "post" && category._ref == ^._id])
  }
`;

export const getEducation = groq`
  *[_type == "education"] | order(startDate desc) {
    _id,
    institution,
    degree,
    field,
    startDate,
    endDate,
    isCurrent,
    gpa,
    description,
    institutionLogo,
    websiteUrl
  }
`;

export const getCertifications = groq`
  *[_type == "certification"] | order(issuedDate desc) {
    _id,
    name,
    issuer,
    issuedDate,
    credentialId,
    credentialUrl,
    category,
    certificateImage
  }
`;

export const getSkills = groq`
  *[_type == "skill"] | order(category asc, name asc) {
    _id,
    name,
    category,
    proficiencyLevel,
    icon,
    uploadedIcon
  }
`;

export const getSiteConfig = groq`
  *[_type == "siteConfig"][0] {
    _id,
    ownerName,
    tagline,
    shortBio,
    longBio,
    email,
    phone,
    location,
    githubUrl,
    linkedinUrl,
    domain,
    metaDescription,
    profileImage,
    ogImage,
    "resumeFileUrl": resumeFile.asset->url,
    roles,
    terminalLines,
    stats,
    contactHeadline,
    contactDescription,
    projectsTitle,
    projectsDescription,
    blogTitle,
    blogDescription,
    aboutHeading,
    skillsHeading,
    skillsIntro,
    experienceHeading,
    experienceIntro,
    educationHeading,
    educationIntro,
    certificationsHeading,
    certificationsIntro,
    resumeHeading,
    resumeIntro,
    credlyUrl,
    techStackHeading,
    techStackIntro,
    featuredProjectsHeading,
    featuredProjectsIntro,
    latestPostsHeading,
    latestPostsIntro,
    featuredPublicationsHeading,
    featuredPublicationsIntro,
    publicationsLabel,
    publicationsTitle,
    publicationsDescription,
    publicationsTile1Title,
    publicationsTile1Text,
    publicationsTile2Title,
    publicationsTile2Text,
    blogLabel,
    blogTile1Title,
    blogTile1Text,
    blogTile2Title,
    blogTile2Text,
    authorCardLabel,
    authorCardRole,
    authorCardBio,
    homeMetaDescription,
    aboutMetaDescription,
    projectsMetaDescription,
    publicationsMetaDescription,
    blogMetaDescription,
    contactMetaDescription
  }
`;

export const getWorkExperience = groq`
  *[_type == "workExperience"] | order(coalesce(order, 9999) asc, startDate desc) {
    _id,
    company,
    role,
    startDate,
    endDate,
    isCurrent,
    description,
    techUsed,
    location,
    logo,
    websiteUrl,
    order
  }
`;

export const getAllPublications = groq`
  *[_type == "publication"] | order(order asc, publishedDate desc) {
    _id,
    title,
    "slug": slug.current,
    authors,
    venue,
    publishedDate,
    abstract,
    paperUrl,
    "pdfFileUrl": pdfFile.asset->url,
    featured,
    order
  }
`;

export const getFeaturedPublications = groq`
  *[_type == "publication" && featured == true] | order(order asc, publishedDate desc) {
    _id,
    title,
    "slug": slug.current,
    authors,
    venue,
    publishedDate,
    abstract,
    paperUrl,
    "pdfFileUrl": pdfFile.asset->url,
    featured,
    order
  }
`;

export const getProjectBySlug = groq`
  *[_type == "project" && slug.current == $slug][0] {
    "id": _id,
    title,
    "slug": slug.current,
    description,
    techStack,
    githubUrl,
    liveUrl,
    coverImage,
    featured,
    order
  }
`;
