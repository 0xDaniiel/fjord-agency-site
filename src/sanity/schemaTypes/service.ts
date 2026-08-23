import { defineField, defineType } from "sanity";

export const serviceType = defineType({
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title (English)",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "titleSv",
      title: "Title (Swedish)",
      type: "string",
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Web Development", value: "web-development" },
          { title: "Mobile App Development", value: "app-development" },
          { title: "Digital Ads", value: "digital-ads" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "icon",
      title: "Icon name",
      type: "string",
      description: 'Lucide icon name, e.g. "code", "smartphone", "megaphone"',
    }),
    defineField({
      name: "summary",
      title: "Short summary (English)",
      type: "text",
      rows: 3,
      validation: (rule) => rule.max(200),
    }),
    defineField({
      name: "summarySv",
      title: "Short summary (Swedish)",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "body",
      title: "Full description",
      type: "blockContent",
    }),
    defineField({
      name: "order",
      title: "Display order",
      type: "number",
    }),
  ],
});
