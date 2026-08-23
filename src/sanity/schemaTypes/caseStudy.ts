import { defineField, defineType } from "sanity";

export const caseStudyType = defineType({
  name: "caseStudy",
  title: "Recent Work",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Project title (English)",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "titleSv",
      title: "Project title (Swedish)",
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
      name: "client",
      title: "Client name",
      type: "string",
    }),
    defineField({
      name: "liveUrl",
      title: "Live URL",
      type: "url",
    }),
    defineField({
      name: "coverImage",
      title: "Cover image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "services",
      title: "Related services",
      type: "array",
      of: [{ type: "reference", to: [{ type: "service" }] }],
    }),
    defineField({
      name: "summary",
      title: "Short summary (English)",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "summarySv",
      title: "Short summary (Swedish)",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "results",
      title: "Key results",
      type: "array",
      of: [{ type: "string" }],
      description: 'e.g. "40% increase in conversions"',
    }),
    defineField({
      name: "body",
      title: "Full case study",
      type: "blockContent",
    }),
    defineField({
      name: "publishedAt",
      title: "Published at",
      type: "datetime",
    }),
  ],
});
