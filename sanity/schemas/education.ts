import { defineField, defineType } from "sanity";
import { formatDateRange } from "../../lib/dates";
import { logoAltField } from "./logoAltField";

export default defineType({
  name: "education",
  title: "Education",
  type: "document",
  fields: [
    defineField({
      name: "institution",
      title: "Institution",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "degree",
      title: "Degree",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "field",
      title: "Field of Study",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "startDate",
      title: "Start Date",
      type: "date",
      options: {
        dateFormat: "YYYY-MM",
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "endDate",
      title: "End Date",
      type: "date",
      options: {
        dateFormat: "YYYY-MM",
      },
    }),
    defineField({
      name: "isCurrent",
      title: "Currently Studying Here",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "gpa",
      title: "CGPA",
      type: "number",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
    }),
    defineField({
      name: "institutionLogo",
      title: "Institution Logo",
      type: "image",
      description: "Optional. The initials are shown when there is no logo.",
      options: {
        hotspot: true,
      },
      fields: [logoAltField],
    }),
    defineField({
      name: "websiteUrl",
      title: "Website URL",
      type: "url",
      description: "Optional. Turns the institution name into a link.",
    }),
  ],
  orderings: [
    {
      title: "Start date, newest first",
      name: "startDateDesc",
      by: [{ field: "startDate", direction: "desc" }],
    },
    {
      title: "Start date, oldest first",
      name: "startDateAsc",
      by: [{ field: "startDate", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "institution",
      degree: "degree",
      startDate: "startDate",
      endDate: "endDate",
      isCurrent: "isCurrent",
      media: "institutionLogo",
    },
    prepare({ title, degree, startDate, endDate, isCurrent, media }) {
      return {
        title,
        subtitle: [degree, formatDateRange(startDate, endDate, isCurrent)].filter(Boolean).join(" · "),
        media,
      };
    },
  },
});
