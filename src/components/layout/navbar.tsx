"use client";

import { Link } from "@/i18n/navigation";
import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const t = useTranslations("Navbar");

  const links = [
    { href: "/services", label: t("services") },
    { href: "/work", label: t("work") },
    { href: "/pricing", label: t("pricing") },
    { href: "/contact", label: t("contact") },
  ];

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

          <Button
            nativeButton={false}
            render={<Link href="/contact">{t("getQuote")}</Link>}
          />
        </div>

        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Öppna meny"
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
