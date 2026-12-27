import { createClient } from "@sanity/client";

const client = createClient({
  projectId: "ybo5tio3",
  dataset: "production",
  apiVersion: "2024-01-01",
  token: process.env.SANITY_WRITE_TOKEN,
  useCdn: false,
});

const plans = [
  {
    name: "Fjord Launch",
    nameSv: "Fjord Launch",
    category: "web-development",
    price: 9900,
    currency: "SEK",
    billingPeriod: "one-time",
    description: "A professional website that turns visitors into enquiries.",
    descriptionSv:
      "En professionell hemsida som gör besökare till kundförfrågningar.",
    features: [
      "Website with up to five pages",
      "Contact and quote request forms",
      "Basic SEO setup",
      "Google Business Profile setup",
      "Analytics and tracking",
      "Technical launch",
      "Optional website maintenance from 990 SEK/month",
    ],
    featuresSv: [
      "Hemsida med upp till fem sidor",
      "Kontakt- och offertformulär",
      "Grundläggande SEO",
      "Google Business Profile",
      "Analys och mätning",
      "Teknisk lansering",
      "Valfritt webbunderhåll från 990 kr/mån",
    ],
    highlighted: false,
  },
  {
    name: "Fjord Growth",
    nameSv: "Fjord Growth",
    category: "digital-ads",
    price: 5900,
    setupPrice: 19900,
    currency: "SEK",
    billingPeriod: "monthly",
    description:
      "A website plus ad campaigns that bring in customer enquiries.",
    descriptionSv:
      "Hemsida plus annonskampanjer som ger dig kundförfrågningar.",
    features: [
      "Website with up to eight pages",
      "Everything in Fjord Launch",
      "Google Ads or Meta Ads management",
      "Campaign landing page",
      "Ad copy and creative materials",
      "Enquiry and conversion tracking",
      "Basic CRM and lead management",
      "Ongoing campaign follow-up and optimisation",
    ],
    featuresSv: [
      "Hemsida med upp till åtta sidor",
      "Allt i Fjord Launch",
      "Google Ads eller Meta Ads",
      "Kampanjsida för kundförfrågningar",
      "Annonstexter och annonsmaterial",
      "Spårning av förfrågningar och konverteringar",
      "Grundläggande CRM och leadhantering",
      "Löpande kampanjuppföljning och optimering",
    ],
    highlighted: true,
  },
  {
    name: "Fjord Scale",
    nameSv: "Fjord Scale",
    category: "digital-ads",
    price: 9900,
    setupPrice: 34900,
    currency: "SEK",
    billingPeriod: "monthly",
    description:
      "The complete system: ads on both platforms, CRM and automated follow-up.",
    descriptionSv:
      "Hela systemet: annonsering på båda plattformarna, CRM och automatiserad uppföljning.",
    features: [
      "Everything in Fjord Growth",
      "Google Ads and Meta Ads management",
      "Multiple landing pages",
      "CRM setup and automated follow-ups",
      "Email automation",
      "Booking functionality",
      "Conversion optimisation",
      "Detailed performance reporting",
    ],
    featuresSv: [
      "Allt i Fjord Growth",
      "Annonsering på både Google och Meta",
      "Flera landningssidor",
      "CRM och automatiserad kunduppföljning",
      "Mejlautomatisering",
      "Bokningsfunktioner",
      "Konverteringsoptimering",
      "Utökad rapportering",
    ],
    highlighted: false,
  },
];

// Matched by category, so the existing documents are re-used
const services = [
  {
    category: "digital-ads",
    order: 1,
    title: "Facebook, Instagram & Google Ads",
    titleSv: "Facebook-, Instagram- & Google-annonsering",
    summary:
      "Campaigns that reach people in your area exactly when they need your service.",
    summarySv:
      "Kampanjer som når människor i ditt område precis när de behöver din tjänst.",
  },
  {
    category: "web-development",
    order: 2,
    title: "Websites & Landing Pages",
    titleSv: "Hemsidor & landningssidor",
    summary:
      "Professional, mobile-friendly pages built to turn visitors into enquiries.",
    summarySv:
      "Professionella, mobilanpassade sidor som gör besökare till kundförfrågningar.",
  },
  {
    category: "app-development",
    order: 3,
    title: "Lead Management & Reporting",
    titleSv: "Leadhantering & rapportering",
    summary:
      "Every enquiry is collected, organised and delivered to you, with clear reporting on cost per lead.",
    summarySv:
      "Varje förfrågan samlas in, organiseras och levereras till dig, med tydlig rapportering av kostnad per lead.",
  },
];

async function deleteAll(query, label) {
  const ids = await client.fetch(query);
  for (const id of ids) await client.delete(id);
  console.log(`Deleted ${ids.length} ${label}`);
}

async function run() {
  await deleteAll(`*[_type == "testimonial"]._id`, "demo testimonials");
  await deleteAll(
    `*[_type == "caseStudy" && slug.current in ["vauchly", "aerox-presale"]]._id`,
    "off-focus projects",
  );
  await deleteAll(`*[_type == "pricingPlan"]._id`, "old pricing plans");

  for (const p of plans) {
    const r = await client.create({ _type: "pricingPlan", ...p });
    console.log(`Created plan: ${p.name} (${r._id})`);
  }

  for (const s of services) {
    const { category, ...fields } = s;
    const doc = await client.fetch(
      `*[_type == "service" && category == $category][0]{_id}`,
      { category },
    );
    if (!doc) {
      console.warn(`Service not found for category: ${category}`);
      continue;
    }
    await client.patch(doc._id).set(fields).commit();
    console.log(`Updated service: ${fields.title}`);
  }

  console.log("\nDone.");
}

run().catch((err) => {
  console.error("Failed:", err.message);
  process.exit(1);
});
