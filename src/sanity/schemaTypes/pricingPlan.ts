import { defineField, defineType } from "sanity";

export const pricingPlanType = defineType({
  name: "pricingPlan",
  title: "Pricing Plan",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Plan name (English)",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "nameSv",
      title: "Plan name (Swedish)",
      type: "string",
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
    }),
    defineField({
      name: "price",
      title: "Price",
      type: "number",
    }),
    defineField({
      name: "setupPrice",
      title: "One-time setup price",
      type: "number",
      description: "Optional. Shown as '+ X setup' next to a monthly price.",
    }),
    defineField({
      name: "currency",
      title: "Currency",
      type: "string",
      options: {
        list: [
          { title: "SEK (kr)", value: "SEK" },
          { title: "USD ($)", value: "USD" },
          { title: "EUR (€)", value: "EUR" },
          { title: "NGN (₦)", value: "NGN" },
        ],
      },
      initialValue: "SEK",
    }),
    defineField({
      name: "billingPeriod",
      title: "Billing period",
      type: "string",
      options: {
        list: [
          { title: "One-time", value: "one-time" },
          { title: "Monthly", value: "monthly" },
        ],
      },
    }),
    defineField({
      name: "description",
      title: "Description (English)",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "descriptionSv",
      title: "Description (Swedish)",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "features",
      title: "Included features (English)",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "featuresSv",
      title: "Included features (Swedish)",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "highlighted",
      title: "Highlight this plan?",
      type: "boolean",
      initialValue: false,
    }),
  ],
});
