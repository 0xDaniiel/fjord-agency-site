import { Hero } from "@/components/sections/hero";
import { ServicesGrid } from "@/components/sections/services-grid";
import { FeaturedWork } from "@/components/sections/featured-work";
import { Testimonials } from "@/components/sections/testimonials";
import { CtaBand } from "@/components/sections/cta-band";
import { sanityFetch } from "@/sanity/lib/fetch";
import { servicesQuery } from "@/sanity/lib/queries";

type Service = {
  _id: string;
  title: string;
  slug: { current: string };
  category: string;
  icon: string;
  summary: string;
};

export default async function Home() {
  const services = await sanityFetch<Service[]>(servicesQuery);

  return (
    <>
      <Hero />
      <ServicesGrid services={services} />
      <FeaturedWork />
      <Testimonials />
      <CtaBand />
    </>
  );
}
