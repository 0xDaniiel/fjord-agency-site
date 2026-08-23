import { blockContentType } from "./blockContentType";
import { serviceType } from "./service";
import { caseStudyType } from "./caseStudy";
import { pricingPlanType } from "./pricingPlan";
import { teamMemberType } from "./teamMember";
import { testimonialType } from "./testimonial";

export const schema = {
  types: [
    blockContentType,
    serviceType,
    caseStudyType,
    pricingPlanType,
    teamMemberType,
    testimonialType,
  ],
};
