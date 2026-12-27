"use client";

import { Link } from "@/i18n/navigation";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { ArrowRight, Check, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import { useTranslations } from "next-intl";

function AnimatedCounter({
  target,
  prefix = "",
  suffix = "",
}: {
  target: number;
  prefix?: string;
  suffix?: string;
}) {
  const count = useMotionValue(0);
  const rounded = useTransform(
    count,
    (v) => `${prefix}${Math.round(v)}${suffix}`,
  );

  useEffect(() => {
    const controls = animate(count, target, {
      duration: 2,
      delay: 1.2,
      ease: "easeOut",
    });
    return controls.stop;
  }, [count, target]);

  return <motion.span>{rounded}</motion.span>;
}

export function Hero() {
  const t = useTranslations("Hero");
  const bars = [40, 65, 45, 80, 60, 95, 75];

  return (
    <section className="overflow-hidden px-6 pt-16 pb-16 md:pt-16 md:pb-20">
      <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 text-sm font-medium text-muted-foreground"
          >
            {t("eyebrow")}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-semibold tracking-tight md:text-5xl lg:text-6xl"
          >
            {t("headline")}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-xl text-lg text-muted-foreground"
          >
            {t("subtext")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Button
              nativeButton={false}
              size="lg"
              render={
                <Link href="/contact">
                  {t("ctaPrimary")}
                  <ArrowRight size={16} />
                </Link>
              }
            />
            <Button
              nativeButton={false}
              variant="outline"
              size="lg"
              render={<Link href="/#how-it-works">{t("ctaSecondary")}</Link>}
            />
          </motion.div>
        </div>

        <div
          style={{ perspective: "1600px" }}
          className="relative hidden md:flex md:justify-center"
        >
          <div
            className="absolute -inset-20 -z-10 rounded-full bg-primary/10 blur-3xl"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, rotateY: -18, rotateX: 6, y: 0 }}
            animate={{
              opacity: 1,
              rotateY: -10,
              rotateX: 4,
              y: [0, -14, 0],
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.3 },
              rotateY: { duration: 0.8, delay: 0.3 },
              rotateX: { duration: 0.8, delay: 0.3 },
              y: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.1,
              },
            }}
            style={{ transformStyle: "preserve-3d" }}
            className="relative w-65"
          >
            <div className="overflow-hidden rounded-[2.5rem] border-8 border-foreground bg-background shadow-2xl">
              <div className="relative aspect-9/18 bg-muted/30 p-4">
                <div className="flex items-center justify-between text-[10px] font-medium text-muted-foreground">
                  <span>9:41</span>
                  <span>●●●●</span>
                </div>

                <div className="mt-6">
                  <p className="text-xs text-muted-foreground">
                    {t("goodMorning")}
                  </p>
                  <p className="text-base font-semibold">
                    {t("yourDashboard")}
                  </p>
                </div>

                <div className="mt-4 rounded-xl bg-background p-3 shadow-sm">
                  <p className="text-[11px] text-muted-foreground">
                    {t("thisMonth")}
                  </p>
                  <p className="mt-1 text-xl font-semibold">
                    <AnimatedCounter target={48} /> {t("visitors")}
                  </p>
                  <div className="mt-2 flex h-12 items-end gap-1.5">
                    {bars.map((height, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${height}%` }}
                        transition={{
                          duration: 0.6,
                          delay: 0.8 + i * 0.08,
                          ease: "easeOut",
                        }}
                        className={`flex-1 rounded-t-sm ${i % 2 === 0 ? "bg-primary" : "bg-primary/50"}`}
                      />
                    ))}
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 2.2 }}
                  className="mt-3 space-y-2"
                >
                  <p className="text-[11px] font-medium text-muted-foreground">
                    {t("recentActivity")}
                  </p>
                  <div className="flex items-center gap-2 rounded-lg bg-background p-2 shadow-sm">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                      <Check size={11} />
                    </div>
                    <p className="text-[11px]">{t("newOrder")}</p>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg bg-background p-2 shadow-sm">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                      <Users size={11} />
                    </div>
                    <p className="text-[11px]">{t("newSignUps")}</p>
                  </div>
                </motion.div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: -20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 2 }}
              className="absolute -left-16 top-1/3 flex items-center gap-2 rounded-lg border border-border/60 bg-background px-3 py-2 shadow-lg"
              style={{ transform: "translateZ(70px)" }}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-primary">
                <Check size={14} />
              </div>
              <div>
                <p className="text-xs font-medium">{t("projectDelivered")}</p>
                <p className="text-[11px] text-muted-foreground">
                  {t("onTime")}
                </p>
              </div>
            </motion.div>

            <div
              className="absolute -bottom-8 left-1/2 h-8 w-[85%] -translate-x-1/2 rounded-full bg-foreground/10 blur-xl"
              aria-hidden="true"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
