import { defineField, defineType } from "sanity";
import { formatDateRange } from "../../lib/dates";
import { logoAltField } from "./logoAltField";

export default defineType({
  name: "workExperience",
  title: "Work Experience",
  type: "document",
  fields: [
    defineField({
      name: "company",
      title: "Company",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "role",
      title: "Role",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "startDate",
      title: "Start Date",
      type: "date",
      options: { dateFormat: "YYYY-MM" },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "endDate",
      title: "End Date",
      type: "date",
      options: { dateFormat: "YYYY-MM" },
    }),
    defineField({
      name: "isCurrent",
      title: "Currently Working Here",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      description: "Leave a blank line between paragraphs. Start a line with • or - to make a bullet point.",
    }),
    defineField({
      name: "techUsed",
      title: "Technologies Used",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      description: "Optional, e.g. 'Lalitpur, Nepal' or 'Remote'.",
    }),
    defineField({
      name: "logo",
      title: "Company Logo",
      type: "image",
      description: "Optional. The initials are shown when there is no logo.",
      options: { hotspot: true },
      fields: [logoAltField],
    }),
    defineField({
      name: "websiteUrl",
      title: "Website URL",
      type: "url",
      description: "Optional. Turns the company name into a link.",
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      description:
        "Optional. Entries with a number come first, lowest number at the top. Entries without one follow, newest start date first.",
    }),
  ],
  orderings: [
    {
      title: "Start date, newest first",
      name: "startDateDesc",
      by: [{ field: "startDate", direction: "desc" }],
    },
    {
      title: "Display order",
      name: "orderAsc",
      by: [
        { field: "order", direction: "asc" },
        { field: "startDate", direction: "desc" },
      ],
    },
  ],
  preview: {
    select: {
      title: "role",
      company: "company",
      startDate: "startDate",
      endDate: "endDate",
      isCurrent: "isCurrent",
      media: "logo",
    },
    prepare({ title, company, startDate, endDate, isCurrent, media }) {
      return {
        title,
        subtitle: [company?.trim(), formatDateRange(startDate, endDate, isCurrent)].filter(Boolean).join(" · "),
        media,
      };
    },
  },
});
