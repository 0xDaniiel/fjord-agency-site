import { defineField, defineType } from "sanity";

export const testimonialType = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({
      name: "quote",
      title: "Quote",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "authorName",
      title: "Author name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "authorRole",
      title: "Author role / company",
      type: "string",
    }),
    defineField({
      name: "authorPhoto",
      title: "Author photo",
      type: "image",
    }),
    defineField({
      name: "relatedCaseStudy",
      title: "Related case study",
      type: "reference",
      to: [{ type: "caseStudy" }],
    }),
  ],
});
