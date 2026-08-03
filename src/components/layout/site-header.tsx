"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Globe } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

const primaryNav = [
  { href: "/", label: "Home", labelKey: "nav.home" },
  { href: "/about", label: "About", labelKey: "nav.about" },
  { href: "/classes", label: "Classes", labelKey: "nav.classes" },
  { href: "/locations", label: "Centres", labelKey: "nav.locations" },
  { href: "/events", label: "Events", labelKey: "nav.events" },
  { href: "/membership", label: "Membership", labelKey: "nav.membership" },
  { href: "/volunteer", label: "Volunteer", labelKey: "nav.volunteer" },
  { href: "/contact", label: "Contact", labelKey: "nav.contact" },
] as const;

const moreNav = [
  { href: "/news", label: "News" },
  { href: "/resources", label: "Resources" },
  { href: "/events/photos", label: "Event Photos" },
  { href: "/gallery", label: "Gallery" },
  { href: "/login", label: "Member Login" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { locale, setLocale, t } = useI18n();

  return (
    <header className="sticky top-0 z-50 border-b border-mles-green/10 bg-white/95 backdrop-blur-md">
      <div className="container-mles flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
        <Link href="/" className="flex min-w-0 items-center gap-2.5 md:gap-3">
          <Image
            src="/brand/mles-logo.png"
            alt="Malayalam Language Education Society Singapore"
            width={56}
            height={56}
            className="h-11 w-11 shrink-0 object-contain md:h-12 md:w-12"
            priority
          />
          <span className="min-w-0">
            <span className="block font-display text-base font-bold leading-tight text-mles-green md:text-lg">
              MLES
            </span>
            <span className="hidden truncate text-[10px] text-mles-muted sm:block md:text-[11px]">
              Malayalam Language Education Society
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-lg px-2.5 py-2 text-sm font-medium text-mles-ink/75 transition hover:text-mles-green",
                pathname === item.href && "bg-mles-green/8 text-mles-green",
              )}
            >
              {t(item.labelKey)}
            </Link>
          ))}
          <div className="group relative">
            <button
              type="button"
              className="rounded-lg px-2.5 py-2 text-sm font-medium text-mles-ink/75 hover:text-mles-green"
            >
              More
            </button>
            <div className="invisible absolute right-0 top-full z-50 mt-1 min-w-[180px] rounded-xl border border-mles-green/10 bg-white p-2 opacity-0 shadow-lift transition group-hover:visible group-hover:opacity-100">
              {moreNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-lg px-3 py-2 text-sm hover:bg-mles-green/5"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLocale(locale === "en" ? "ml" : "en")}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-semibold text-mles-green hover:bg-mles-green/5"
            aria-label="Toggle language"
          >
            <Globe className="h-3.5 w-3.5" />
            {locale === "en" ? "ML" : "EN"}
          </button>
          <Button asChild size="sm" className="hidden sm:inline-flex" variant="gold">
            <Link href="/register">Register</Link>
          </Button>
          <button
            type="button"
            className="inline-flex rounded-lg p-2 text-mles-green lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-mles-green/10 bg-white lg:hidden">
          <div className="container-mles flex max-h-[70vh] flex-col gap-0.5 overflow-y-auto py-3">
            {[...primaryNav, ...moreNav].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-xl px-3 py-2.5 text-sm font-medium",
                  pathname === item.href
                    ? "bg-mles-green text-white"
                    : "hover:bg-mles-green/5",
                )}
              >
                {"labelKey" in item ? t(item.labelKey) : item.label}
              </Link>
            ))}
            <Button asChild className="mt-2" variant="gold">
              <Link href="/register" onClick={() => setOpen(false)}>
                Register Now
              </Link>
            </Button>
            <p className="px-3 pt-2 text-xs text-mles-muted">{siteConfig.taglineMl}</p>
          </div>
        </div>
      )}
    </header>
  );
}
