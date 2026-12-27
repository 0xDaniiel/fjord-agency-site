"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function ContactPage() {
  const t = useTranslations("ContactPage");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  const contactSchema = z.object({
    name: z.string().min(2, t("nameError")),
    email: z.string().email(t("emailError")),
    service: z.string().min(1, t("serviceError")),
    message: z.string().min(10, t("messageError")),
  });

  type ContactFormValues = z.infer<typeof contactSchema>;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  async function onSubmit(data: ContactFormValues) {
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to send");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-xl"
      >
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
          {t("heading")}
        </h1>
        <p className="mt-4 text-muted-foreground">{t("subtext")}</p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-10 space-y-6">
          <div>
            <label htmlFor="name" className="text-sm font-medium">
              {t("name")}
            </label>
            <input
              id="name"
              {...register("name")}
              className="mt-2 w-full rounded-lg bg-accent/40 px-4 py-2.5 text-sm outline-none ring-1 ring-transparent transition-all focus:ring-primary"
              placeholder={t("namePlaceholder")}
            />
            {errors.name && (
              <p className="mt-1 text-xs text-destructive">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="text-sm font-medium">
              {t("email")}
            </label>
            <input
              id="email"
              type="email"
              {...register("email")}
              className="mt-2 w-full rounded-lg bg-accent/40 px-4 py-2.5 text-sm outline-none ring-1 ring-transparent transition-all focus:ring-primary"
              placeholder={t("emailPlaceholder")}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-destructive">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="service" className="text-sm font-medium">
              {t("service")}
            </label>
            <select
              id="service"
              {...register("service")}
              defaultValue=""
              className="mt-2 w-full rounded-lg bg-accent/40 px-4 py-2.5 text-sm outline-none ring-1 ring-transparent transition-all focus:ring-primary"
            >
              <option value="" disabled>
                {t("servicePlaceholder")}
              </option>
              <option value="web-development">{t("serviceWeb")}</option>
              <option value="app-development">{t("serviceApp")}</option>
              <option value="digital-ads">{t("serviceAds")}</option>
              <option value="not-sure">{t("serviceNotSure")}</option>
            </select>
            {errors.service && (
              <p className="mt-1 text-xs text-destructive">
                {errors.service.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="message" className="text-sm font-medium">
              {t("message")}
            </label>
            <textarea
              id="message"
              rows={5}
              {...register("message")}
              className="mt-2 w-full resize-none rounded-lg bg-accent/40 px-4 py-2.5 text-sm outline-none ring-1 ring-transparent transition-all focus:ring-primary"
              placeholder={t("messagePlaceholder")}
            />
            {errors.message && (
              <p className="mt-1 text-xs text-destructive">
                {errors.message.message}
              </p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={status === "submitting"}
          >
            {status === "submitting" ? t("sending") : t("sendMessage")}
          </Button>

          <p className="text-xs text-muted-foreground">
            {t.rich("privacyNote", {
              link: (chunks) => (
                <Link href="/privacy" className="underline hover:text-primary">
                  {chunks}
                </Link>
              ),
            })}
          </p>
          {status === "success" && (
            <p className="text-sm text-primary">{t("successMessage")}</p>
          )}
          {status === "error" && (
            <p className="text-sm text-destructive">{t("errorMessage")}</p>
          )}
        </form>
      </motion.div>
    </div>
  );
}
