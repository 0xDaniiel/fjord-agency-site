export const servicesQuery = `*[_type == "service"] | order(order asc) {
  _id,
  title,
  titleSv,
  slug,
  category,
  icon,
  summary,
  summarySv
}`;

export const caseStudiesQuery = `*[_type == "caseStudy"] | order(publishedAt desc) {
  _id,
  title,
  slug,
  client,
  coverImage,
  summary,
  summarySv,
  liveUrl,
  "services": services[]->title
}`;

export const caseStudyBySlugQuery = `*[_type == "caseStudy" && slug.current == $slug][0] {
  _id,
  title,
  client,
  coverImage,
  summary,
  summarySv,
  results,
  body,
  liveUrl,
  "services": services[]->title
}`;

export const testimonialsQuery = `*[_type == "testimonial"] {
  _id,
  quote,
  authorName,
  authorRole,
  authorPhoto
}`;

export const pricingPlansQuery = `*[_type == "pricingPlan"] | order(coalesce(setupPrice, price) asc) {
  _id, name, nameSv, category, price, setupPrice, currency, billingPeriod,
  description, descriptionSv, features, featuresSv, highlighted
}`;
