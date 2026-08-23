import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.documentTypeListItem("service").title("Services"),
      S.documentTypeListItem("caseStudy").title("Recent Work"),
      S.documentTypeListItem("pricingPlan").title("Pricing Plans"),
      S.documentTypeListItem("teamMember").title("Team Members"),
      S.documentTypeListItem("testimonial").title("Testimonials"),
    ]);
