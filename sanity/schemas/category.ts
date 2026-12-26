import { createElement } from "react";
import { defineField, defineType } from "sanity";
import { categoryColorStyle } from "../../lib/categories";

export default defineType({
  name: "category",
  title: "Category",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "color",
      title: "Color",
      type: "string",
      description: "Optional hex code for the badge and the blog filter button, e.g. #166534. Anything else uses the default blue.",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      description: "Optional. Shown above the post list when this category is selected on the blog.",
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      description:
        "Optional. Categories with a number come first, lowest number at the left. The rest follow alphabetically.",
    }),
  ],
  orderings: [
    {
      title: "Display order",
      name: "orderAsc",
      by: [
        { field: "order", direction: "asc" },
        { field: "title", direction: "asc" },
      ],
    },
    { title: "Title", name: "titleAsc", by: [{ field: "title", direction: "asc" }] },
  ],
  preview: {
    select: { title: "title", description: "description", order: "order", color: "color" },
    prepare({ title, description, order, color }) {
      const style = categoryColorStyle(color);
      return {
        title,
        subtitle: [typeof order === "number" ? `Order ${order}` : "No order set", description]
          .filter(Boolean)
          .join(" · "),
        media: style
          ? createElement("span", {
              style: { display: "block", width: "100%", height: "100%", backgroundColor: style.backgroundColor },
            })
          : undefined,
      };
    },
  },
});
