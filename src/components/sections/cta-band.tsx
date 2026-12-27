"use client";

import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";

export function CtaBand() {
  const t = useTranslations("CtaBand");

  return (
    <section className="px-6 py-20 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-4xl rounded-2xl bg-primary px-8 py-16 text-center text-primary-foreground md:py-20"
      >
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
          {t("heading")}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-background/70">
          {t("subtext")}
        </p>
        <div className="mt-8">
          <Button
            nativeButton={false}
            size="lg"
            className="bg-white text-primary hover:bg-white/90"
            render={
              <Link href="/contact">
                {t("cta")}
                <ArrowRight size={16} />
              </Link>
            }
          />
        </div>
      </motion.div>
    </section>
  );
}
