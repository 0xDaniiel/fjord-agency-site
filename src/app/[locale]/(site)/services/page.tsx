"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Smartphone,
  Megaphone,
  Check,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";

const imageMap: Record<string, string> = {
  "web-development": "/images/service-web.png",
  "app-development": "/images/service-mobile.png",
  "digital-ads": "/images/service-ads.png",
};

const serviceConfig: {
  id: string;
  icon: LucideIcon;
  key: "webDevelopment" | "appDevelopment" | "digitalAds";
}[] = [
  { id: "web-development", icon: Code2, key: "webDevelopment" },
  { id: "app-development", icon: Smartphone, key: "appDevelopment" },
  { id: "digital-ads", icon: Megaphone, key: "digitalAds" },
];

export default function ServicesPage() {
  const t = useTranslations("ServicesPage");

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

      <div className="mx-auto mt-20 max-w-5xl space-y-24">
        {serviceConfig.map((service, i) => {
          const reversed = i % 2 === 1;
          const features = t.raw(`${service.key}.features`) as string[];

          return (
            <div
              key={service.id}
              id={service.id}
              className={`flex scroll-mt-24 flex-col gap-10 md:flex-row md:items-center ${
                reversed ? "md:flex-row-reverse" : ""
              }`}
            >
              <motion.div
                initial={{ opacity: 0, x: reversed ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="flex-1"
              >
                <div className="relative h-16 w-16 overflow-hidden rounded-xl">
                  <Image
                    src={imageMap[service.id]}
                    alt={t(`${service.key}.title`)}
                    fill
                    className="object-contain"
                  />
                </div>
                <h2 className="mt-6 text-2xl font-semibold tracking-tight md:text-3xl">
                  {t(`${service.key}.title`)}
                </h2>
                <p className="mt-3 text-muted-foreground">
                  {t(`${service.key}.description`)}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: reversed ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="flex-1 rounded-2xl bg-accent/30 p-8"
              >
                <ul className="space-y-3">
                  {features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm"
                    >
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0 text-primary"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
