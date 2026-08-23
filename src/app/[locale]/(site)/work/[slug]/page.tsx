import { notFound } from "next/navigation";
import Image from "next/image";
import { PortableText, type PortableTextBlock } from "next-sanity";
import { sanityFetch } from "@/sanity/lib/fetch";
import { caseStudyBySlugQuery } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import { ArrowUpRight } from "lucide-react";
import { getTranslations, getLocale } from "next-intl/server";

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
  client?: string;
  coverImage?: SanityImage;
  summary?: string;
  summarySv?: string;
  results?: string[];
  body?: PortableTextBlock[];
  services?: string[];
  liveUrl?: string;
};

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await sanityFetch<CaseStudy>(caseStudyBySlugQuery, { slug });
  const t = await getTranslations("CaseStudyPage");
  const locale = await getLocale();

  if (!project) notFound();

  return (
    <div className="px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {project.services?.[0] ?? t("projectLabel")}
          {project.client ? ` · ${project.client}` : ""}
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">
          {project.title}
        </h1>
        {project.summary && (
          <p className="mt-4 text-muted-foreground">
            {locale === "sv" && project.summarySv
              ? project.summarySv
              : project.summary}
          </p>
        )}

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary"
          >
            {t("visitLiveSite")}
            <ArrowUpRight size={14} />
          </a>
        )}

        {project.coverImage && (
          <div className="relative mt-10 aspect-video overflow-hidden rounded-xl bg-muted">
            <Image
              src={urlFor(project.coverImage).url()}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>
        )}

        {project.results && project.results.length > 0 && (
          <div className="mt-10 grid gap-4 rounded-xl border border-border/40 p-8 sm:grid-cols-2">
            {project.results.map((result) => (
              <p key={result} className="text-sm font-medium">
                {result}
              </p>
            ))}
          </div>
        )}

        {project.body && (
          <div className="prose prose-neutral mt-10 max-w-none">
            <PortableText value={project.body} />
          </div>
        )}
      </div>
    </div>
  );
}
