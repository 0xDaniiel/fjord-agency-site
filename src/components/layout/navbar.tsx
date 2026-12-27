"use client";

import { Link } from "@/i18n/navigation";
import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useParams } from "next/navigation";
import { GB, SE } from "country-flag-icons/react/3x2";
import { useTranslations } from "next-intl";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const params = useParams();
  const currentLocale = params.locale as string;
  const t = useTranslations("Navbar");

  const links = [
    { href: "/services", label: t("services") },
    { href: "/work", label: t("work") },
    { href: "/pricing", label: t("pricing") },
    { href: "/contact", label: t("contact") },
  ];

  function switchLocale(locale: string) {
    if (locale === currentLocale) return;
    router.replace(pathname, { locale });
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/images/fjord.png"
            alt="Fjord"
            width={28}
            height={28}
            style={{ width: "auto", height: "28px" }}
          />
          <span className="text-lg font-semibold tracking-tight">Fjord</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <div className="flex items-center gap-1 rounded-full bg-accent/50 p-1 text-xs font-medium">
            <button
              onClick={() => switchLocale("en")}
              className={`flex items-center gap-1.5 cursor-pointer rounded-full px-2.5 py-1 transition-colors ${
                currentLocale === "en"
                  ? "bg-background shadow-sm"
                  : "text-muted-foreground"
              }`}
            >
              <GB className="h-3 w-4 rounded-sm" />
              EN
            </button>
            <button
              onClick={() => switchLocale("sv")}
              className={`flex items-center gap-1.5 cursor-pointer rounded-full px-2.5 py-1 transition-colors ${
                currentLocale === "sv"
                  ? "bg-background shadow-sm"
                  : "text-muted-foreground"
              }`}
            >
              <SE className="h-3 w-4 rounded-sm" />
              SV
            </button>
          </div>

          <Button
            nativeButton={false}
            render={<Link href="/contact">{t("getQuote")}</Link>}
          />
        </div>

        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-4 border-t border-border/40 px-6 py-6 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}

          <div className="mt-2 flex items-center gap-1 rounded-full bg-accent/50 p-1 text-xs font-medium">
            <button
              onClick={() => switchLocale("en")}
              className={`flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full px-2.5 py-1.5 transition-colors ${
                currentLocale === "en"
                  ? "bg-background shadow-sm"
                  : "text-muted-foreground"
              }`}
            >
              <GB className="h-3 w-4 rounded-sm" />
              EN
            </button>
            <button
              onClick={() => switchLocale("sv")}
              className={`flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full px-2.5 py-1.5 transition-colors ${
                currentLocale === "sv"
                  ? "bg-background shadow-sm"
                  : "text-muted-foreground"
              }`}
            >
              <SE className="h-3 w-4 rounded-sm" />
              SV
            </button>
          </div>

          <Button
            nativeButton={false}
            className="w-full"
            render={
              <Link href="/contact" onClick={() => setOpen(false)}>
                {t("getQuote")}
              </Link>
            }
          />
        </nav>
      )}
    </header>
  );
}
