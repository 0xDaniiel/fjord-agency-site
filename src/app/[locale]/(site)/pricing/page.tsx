"use client";

import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { client } from "@/sanity/lib/client";
import { pricingPlansQuery } from "@/sanity/lib/queries";
import { useLocale, useTranslations } from "next-intl";

type PricingPlan = {
  _id: string;
  name: string;
  nameSv?: string;
  category?: string;
  price?: number;
  setupPrice?: number;
  currency?: string;
  billingPeriod?: "one-time" | "monthly";
  description?: string;
  descriptionSv?: string;
  features?: string[];
  featuresSv?: string[];
  highlighted?: boolean;
};

export default function PricingPage() {
  const [plans, setPlans] = useState<PricingPlan[]>([]);
  const [loaded, setLoaded] = useState(false);
  const t = useTranslations("PricingPage");
  const locale = useLocale();

  useEffect(() => {
    client.fetch<PricingPlan[]>(pricingPlansQuery).then((data) => {
      setPlans(data);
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

      {loaded && plans.length === 0 && (
        <p className="mt-16 text-center text-sm text-muted-foreground">
          {t("comingSoon")}
        </p>
      )}

      <div className="mx-auto mt-16 grid max-w-5xl gap-6 md:grid-cols-3">
        {plans.map((plan, i) => {
          const displayName =
            locale === "sv" && plan.nameSv ? plan.nameSv : plan.name;
          const displayDescription =
            locale === "sv" && plan.descriptionSv
              ? plan.descriptionSv
              : plan.description;
          const displayFeatures =
            locale === "sv" && plan.featuresSv?.length
              ? plan.featuresSv
              : plan.features;

          return (
            <motion.div
              key={plan._id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`flex flex-col rounded-2xl p-8 ${
                plan.highlighted
                  ? "bg-primary text-primary-foreground shadow-xl"
                  : "bg-accent/30"
              }`}
            >
              <h3 className="text-lg font-medium">{displayName}</h3>
              {displayDescription && (
                <p
                  className={`mt-2 text-sm ${
                    plan.highlighted
                      ? "text-primary-foreground/80"
                      : "text-muted-foreground"
                  }`}
                >
                  {displayDescription}
                </p>
              )}

              <div className="mt-6">
                {plan.price != null ? (
                  <>
                    <span className="text-3xl font-semibold">
                      {plan.price.toLocaleString(
                        locale === "sv" ? "sv-SE" : "en-US",
                      )}{" "}
                      {plan.currency ?? "SEK"}
                    </span>
                    {plan.billingPeriod === "monthly" && (
                      <span
                        className={
                          plan.highlighted
                            ? "text-primary-foreground/80"
                            : "text-muted-foreground"
                        }
                      >
                        /{t("month")}
                      </span>
                    )}
                    {plan.setupPrice != null && (
                      <p
                        className={`mt-1 text-sm ${plan.highlighted ? "text-primary-foreground/80" : "text-muted-foreground"}`}
                      >
                        +{" "}
                        {plan.setupPrice.toLocaleString(
                          locale === "sv" ? "sv-SE" : "en-US",
                        )}{" "}
                        {plan.currency ?? "SEK"} {t("setup")}
                      </p>
                    )}
                  </>
                ) : (
                  <span className="text-2xl font-semibold">
                    {t("customPricing")}
                  </span>
                )}
              </div>

              {displayFeatures && displayFeatures.length > 0 && (
                <ul className="mt-6 flex-1 space-y-3">
                  {displayFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm"
                    >
                      <Check
                        size={16}
                        className={`mt-0.5 shrink-0 ${
                          plan.highlighted
                            ? "text-primary-foreground"
                            : "text-primary"
                        }`}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              )}

              <Button
                nativeButton={false}
                className={`mt-8 w-full ${
                  plan.highlighted
                    ? "bg-white text-primary hover:bg-white/90"
                    : ""
                }`}
                variant={plan.highlighted ? "default" : "outline"}
                render={<Link href="/contact">{t("getStarted")}</Link>}
              />
            </motion.div>
          );
        })}
      </div>
      <p className="mx-auto mt-8 max-w-5xl text-center text-xs text-muted-foreground">
        {t("vatNote")}
      </p>
    </div>
  );
}
