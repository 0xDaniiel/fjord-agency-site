import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { sanityFetch } from "@/sanity/lib/fetch";
import { caseStudiesQuery } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import { getTranslations } from "next-intl/server";

import { getLocale } from "next-intl/server";

type SanityImage = {
  asset: {
    _ref: string;
    _type: "reference";
  };
  [key: string]: unknown;
};

type CaseStudy = {
  _id: string;
  title: string;
  slug: { current: string };
  client?: string;
  coverImage?: SanityImage;
  summary?: string;
  summarySv?: string;
  services?: string[];
};

export async function FeaturedWork() {
  const projects = await sanityFetch<CaseStudy[]>(caseStudiesQuery);
  const t = await getTranslations("FeaturedWork");
  const locale = await getLocale();
  if (!projects || projects.length === 0) return null;

  return (
    <section className="bg-muted/20 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              {t("heading")}
            </h2>
            <p className="mt-4 max-w-xl text-muted-foreground">
              {t("subtext")}
            </p>
          </div>

          <Button
            nativeButton={false}
            variant="outline"
            className="border-primary text-primary hover:bg-accent"
            render={
              <Link href="/work">
                {t("viewAll")}
                <ArrowRight size={16} />
              </Link>
            }
          />
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {projects.slice(0, 3).map((project) => (
            <Link
              key={project._id}
              href={`/work/${project.slug.current}`}
              className="group block"
            >
              <div className="relative aspect-4/3 overflow-hidden rounded-xl bg-muted">
                {project.coverImage ? (
                  <Image
                    src={urlFor(project.coverImage).url()}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                    No image
                  </div>
                )}
              </div>
              <p className="mt-4 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {project.services?.[0] ?? "Project"}
              </p>
              <h3 className="mt-1 text-lg font-medium">{project.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {locale === "sv" && project.summarySv
                  ? project.summarySv
                  : project.summary}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
