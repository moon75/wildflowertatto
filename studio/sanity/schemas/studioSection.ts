import { defineField, defineType } from "sanity";

export const studioSection = defineType({
  name: "studioSection",
  title: "About the studio (home page)",
  type: "document",
  description: "The section on the home page introducing Delft Blue Tattoo Studio.",
  fields: [
    defineField({
      name: "show",
      title: "Show this section on the home page",
      type: "boolean",
      initialValue: true,
    }),
    defineField({ name: "heading_en", title: "Title (English)", type: "string", placeholder: "About the studio" }),
    defineField({ name: "heading_nl", title: "Title (Dutch)", type: "string", placeholder: "Over de studio" }),
    defineField({
      name: "image",
      title: "Photo of the studio",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Short description of the photo", type: "string" })],
    }),
    defineField({
      name: "text_en",
      title: "Text under the photo (English)",
      type: "text",
      rows: 8,
      description: "Leave an empty line between paragraphs.",
    }),
    defineField({ name: "text_nl", title: "Text under the photo (Dutch)", type: "text", rows: 8 }),
    defineField({
      name: "button_en",
      title: "Button text (English)",
      type: "string",
      placeholder: "Visit Delft Blue Tattoo Studio →",
    }),
    defineField({ name: "button_nl", title: "Button text (Dutch)", type: "string", placeholder: "Bezoek Delft Blue Tattoo Studio →" }),
    defineField({
      name: "link",
      title: "Button link",
      type: "url",
      initialValue: "https://www.delftbluetattoo.nl",
      description: "Leave empty to link to https://www.delftbluetattoo.nl",
    }),
  ],
  preview: { prepare: () => ({ title: "About the studio" }) },
});
