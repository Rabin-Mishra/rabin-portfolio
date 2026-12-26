import { defineField } from "sanity";

/** Alt text sub-field for logo images: required as soon as an image is set. */
export const logoAltField = defineField({
  name: "alt",
  title: "Alt text",
  type: "string",
  description: "Describes the logo for screen readers, e.g. 'Pokhara University logo'.",
  validation: (Rule) =>
    Rule.custom((alt, context) => {
      const hasImage = Boolean((context.parent as { asset?: unknown } | undefined)?.asset);
      return hasImage && !alt?.trim() ? "Alt text is required when a logo is set." : true;
    }),
});
