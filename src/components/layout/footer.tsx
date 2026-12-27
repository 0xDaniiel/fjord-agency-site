"use client";

import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { useTranslations } from "next-intl";

export function Footer() {
  const t = useTranslations("Footer");

  const footerLinks = {
    [t("servicesHeading")]: [
      { href: "/services#web-development", label: t("webDevelopment") },
      { href: "/services#app-development", label: t("appDevelopment") },
      { href: "/services#digital-ads", label: t("digitalAds") },
    ],
    [t("companyHeading")]: [
      { href: "/work", label: t("ourWork") },
      { href: "/pricing", label: t("pricingLink") },
      { href: "/contact", label: t("contactLink") },
    ],
  };

  return (
    <footer className="border-t border-border/40 bg-background">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/images/fjord.png"
                alt="Fjord"
                width={28}
                height={28}
                style={{ width: "auto", height: "28px" }}
              />
              <span className="text-lg font-semibold tracking-tight">
                Fjord
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              {t("tagline")}
            </p>
          </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-sm font-medium">{heading}</h4>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border/40 pt-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} Fjord. {t("rights")}
          </p>
          <Link href="/privacy" className="hover:text-primary">
            {t("privacy")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
