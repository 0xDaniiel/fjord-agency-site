"use client";

import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Code2,
  Smartphone,
  Megaphone,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

type Service = {
  _id: string;
  title: string;
  titleSv?: string;
  slug: { current: string };
  category: string;
  icon: string;
  summary: string;
  summarySv?: string;
};

const iconMap: Record<string, LucideIcon> = {
  code: Code2,
  smartphone: Smartphone,
  megaphone: Megaphone,
};

const imageMap: Record<string, string> = {
  "web-development": "/images/service-web.png",
  "app-development": "/images/service-mobile.png",
  "digital-ads": "/images/service-ads.png",
};

function ServicePanel({
  src,
  alt,
  fromLeft,
}: {
  src: string;
  alt: string;
  fromLeft: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: fromLeft ? -80 : 80 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="relative flex aspect-4/3 items-center justify-center overflow-hidden rounded-2xl bg-accent/40"
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-contain p-6"
      />
    </motion.div>
  );
}

export function ServicesGrid({ services }: { services: Service[] }) {
  const t = useTranslations("ServicesGrid");
  const locale = useLocale();

  if (!services || services.length === 0) return null;

  return (
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            {t("heading")}
          </h2>
          <p className="mt-4 text-muted-foreground">{t("subtext")}</p>
        </div>

        <div className="mt-20 space-y-24">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] ?? Code2;
            const reversed = i % 2 === 1;
            const imageSrc =
              imageMap[service.category] ?? "/images/service-web.png";

            return (
              <div
                key={service._id}
                className={`flex flex-col items-center gap-10 md:gap-16 ${
                  reversed ? "md:flex-row-reverse" : "md:flex-row"
                }`}
              >
                <div className="flex-1">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent text-primary">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-6 text-2xl font-semibold tracking-tight md:text-3xl">
                    {locale === "sv" && service.titleSv
                      ? service.titleSv
                      : service.title}
                  </h3>
                  <p className="mt-4 max-w-md text-muted-foreground">
                    {locale === "sv" && service.summarySv
                      ? service.summarySv
                      : service.summary}
                  </p>

                  <Link
                    href={`/services#${service.category}`}
                    className="group mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary"
                  >
                    {t("learnMore")}
                    <ArrowRight
                      size={14}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>

                <div className="flex-1">
                  <ServicePanel
                    src={imageSrc}
                    alt={
                      locale === "sv" && service.titleSv
                        ? service.titleSv
                        : service.title
                    }
                    fromLeft={!reversed}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
