"use client";

import { motion } from "framer-motion";
import {
  HardHat,
  Home,
  PaintRoller,
  Sparkles,
  Trees,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";

const industries: { key: string; icon: LucideIcon }[] = [
  { key: "construction", icon: HardHat },
  { key: "roofing", icon: Home },
  { key: "painting", icon: PaintRoller },
  { key: "cleaning", icon: Sparkles },
  { key: "landscaping", icon: Trees },
  { key: "moving", icon: Truck },
];

export function Industries() {
  const t = useTranslations("Industries");

  return (
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            {t("heading")}
          </h2>
          <p className="mt-4 text-muted-foreground">{t("subtext")}</p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {industries.map(({ key, icon: Icon }, i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
              className="flex items-center gap-4 rounded-2xl bg-accent/30 p-6"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                <Icon size={22} />
              </div>
              <p className="font-medium">{t(`items.${key}`)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
