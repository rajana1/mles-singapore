import Image from "next/image";
import Link from "next/link";
import { Share2, Globe, Video } from "lucide-react";
import { navItems, siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-mles-green-dark text-white">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1920&q=60)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-mles-green-dark via-mles-green-dark/95 to-mles-green-dark/90" />

      <div className="container-mles relative section-pad">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <Image
                src="/brand/mles-logo.png"
                alt="MLES Singapore"
                width={64}
                height={64}
                className="h-14 w-14 rounded-full bg-white object-contain p-1"
              />
              <div>
                <p className="font-display text-2xl font-bold">{siteConfig.shortName}</p>
                <p className="text-sm text-white/75">{siteConfig.fullName}</p>
              </div>
            </div>
            <p className="mt-4 text-sm text-mles-gold">{siteConfig.tagline}</p>
            <p className="mt-1 font-display text-lg text-white/90">{siteConfig.taglineMl}</p>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-mles-gold">
              Explore
            </p>
            <ul className="space-y-2 text-sm text-white/80">
              {navItems.slice(0, 6).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-mles-gold">
              Get Involved
            </p>
            <ul className="space-y-2 text-sm text-white/80">
              {navItems.slice(6).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/register" className="font-semibold text-mles-gold hover:text-white">
                  Register Now
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-white">
                  Member Login
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-mles-gold">
              Contact
            </p>
            <ul className="space-y-2 text-sm text-white/80">
              <li>{siteConfig.email}</li>
              <li>{siteConfig.phone}</li>
              <li>{siteConfig.address}</li>
            </ul>
            <div className="mt-4 flex gap-3">
              <a href={siteConfig.social.facebook} aria-label="Facebook" className="rounded-full bg-white/10 p-2 hover:bg-mles-gold hover:text-white">
                <Share2 className="h-4 w-4" />
              </a>
              <a href={siteConfig.social.instagram} aria-label="Instagram" className="rounded-full bg-white/10 p-2 hover:bg-mles-gold hover:text-white">
                <Globe className="h-4 w-4" />
              </a>
              <a href={siteConfig.social.youtube} aria-label="YouTube" className="rounded-full bg-white/10 p-2 hover:bg-mles-gold hover:text-white">
                <Video className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.fullName}. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms of Use
            </Link>
            <Link href="/cookies" className="hover:text-white">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
