"use client";

import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import { client } from "@/sanity/lib/client";
import { caseStudiesQuery } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import { useLocale, useTranslations } from "next-intl";

type SanityImage = {
  asset: { _ref: string; _type: "reference" };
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
  liveUrl?: string;
  services?: string[];
};

export default function WorkPage() {
  const [projects, setProjects] = useState<CaseStudy[]>([]);
  const [loaded, setLoaded] = useState(false);
  const t = useTranslations("WorkPage");
  const locale = useLocale();

  useEffect(() => {
    client.fetch<CaseStudy[]>(caseStudiesQuery).then((data) => {
      setProjects(data);
      setLoaded(true);
    });
  }, []);

  return (
    <div className="px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-3xl text-center"
      >
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
          {t("heading")}
        </h1>
        <p className="mt-4 text-muted-foreground">{t("subtext")}</p>
      </motion.div>

      {loaded && projects.length === 0 && (
        <p className="mt-16 text-center text-sm text-muted-foreground">
          {t("comingSoon")}
        </p>
      )}

      <div className="mx-auto mt-16 grid max-w-6xl gap-8 md:grid-cols-3">
        {projects.map((project, i) => (
          <motion.div
            key={project._id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
          >
            <Link
              href={`/work/${project.slug.current}`}
              className="group block"
            >
              <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-accent/30">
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
              <p className="mt-4 text-xs font-medium uppercase tracking-wide text-primary">
                {project.services?.[0] ?? t("projectLabel")}
              </p>
              <h3 className="mt-1 text-lg font-medium">{project.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {locale === "sv" && project.summarySv
                  ? project.summarySv
                  : project.summary}
              </p>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
