"use client";

import { useEffect, useState } from "react";
import { Quote } from "lucide-react";
import { client } from "@/sanity/lib/client";
import { testimonialsQuery } from "@/sanity/lib/queries";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import { useTranslations } from "next-intl";

type SanityImage = {
  asset: {
    _ref: string;
    _type: "reference";
  };
  [key: string]: unknown;
};

type Testimonial = {
  _id: string;
  quote: string;
  authorName: string;
  authorRole?: string;
  authorPhoto?: SanityImage;
};

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <div className="w-105 shrink-0 rounded-2xl bg-accent/30 p-8 shadow-sm">
      <Quote size={28} className="text-primary" />
      <p className="mt-5 text-base leading-relaxed">{t.quote}</p>
      <div className="mt-8 flex items-center gap-3">
        {t.authorPhoto && (
          <Image
            src={urlFor(t.authorPhoto).width(40).height(40).url()}
            alt={t.authorName}
            width={40}
            height={40}
            className="rounded-full object-cover"
          />
        )}
        <div>
          <p className="text-sm font-medium">{t.authorName}</p>
          {t.authorRole && (
            <p className="text-sm text-muted-foreground">{t.authorRole}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  const t = useTranslations("Testimonials");
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  useEffect(() => {
    client.fetch<Testimonial[]>(testimonialsQuery).then(setTestimonials);
  }, []);

  if (!testimonials || testimonials.length === 0) return null;

  const loop = [...testimonials, ...testimonials];

  return (
    <section className="overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
          {t("heading")}
        </h2>
      </div>

      <div className="relative mt-14">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-linear-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-linear-to-l from-background to-transparent" />

        <div className="flex w-max animate-marquee gap-6 px-6">
          {loop.map((tItem, i) => (
            <TestimonialCard key={`${tItem._id}-${i}`} t={tItem} />
          ))}
        </div>
      </div>
    </section>
  );
}