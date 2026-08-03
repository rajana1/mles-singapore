"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { siteConfig } from "@/config/site";
import {
  type AuthSession,
  clearAuthSession,
  getAuthSession,
  getPortalPath,
  getRoleLabel,
} from "@/lib/auth";
import { cn } from "@/lib/utils";

export function PortalShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [session, setSession] = useState<AuthSession | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setSession(getAuthSession());
    setReady(true);
  }, [pathname]);

  const handleLogout = async () => {
    clearAuthSession();
    try {
      await fetch("/api/auth/login", { method: "DELETE" });
    } catch {
      // ignore
    }
    router.push("/login");
    router.refresh();
  };

  if (!ready) {
    return (
      <div className="container-mles flex min-h-[50vh] items-center justify-center">
        <div className="h-8 w-8 animate-pulse rounded-full bg-mles-green/20" />
      </div>
    );
  }

  return (
    <div className="bg-mles-cream/40 pattern-malayalam min-h-[70vh]">
      <div className="border-b border-mles-green/10 bg-white shadow-soft">
        <div className="container-mles flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/brand/mles-logo.png"
              alt="MLES"
              width={44}
              height={44}
              className="h-11 w-11 object-contain"
            />
            <div>
              <p className="font-display text-lg font-semibold text-mles-green-dark">
                {siteConfig.shortName} Portal
              </p>
              {session ? (
                <p className="text-sm text-mles-muted">
                  {session.email}{" "}
                  <Badge variant="gold" className="ml-1">
                    {getRoleLabel(session.role)}
                  </Badge>
                </p>
              ) : (
                <p className="text-sm text-mles-muted">Please sign in to continue</p>
              )}
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-2">
            {session && (
              <>
                <Link
                  href={getPortalPath(session.role)}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                    pathname === getPortalPath(session.role)
                      ? "bg-mles-green text-white"
                      : "text-mles-green hover:bg-mles-green/10",
                  )}
                >
                  My Dashboard
                </Link>
                {session.role === "administrator" && (
                  <>
                    <Link
                      href="/portal/admin/events"
                      className={cn(
                        "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                        pathname?.startsWith("/portal/admin/events")
                          ? "bg-mles-green text-white"
                          : "text-mles-green hover:bg-mles-green/10",
                      )}
                    >
                      Events
                    </Link>
                    <Link
                      href="/portal/admin/classes"
                      className={cn(
                        "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                        pathname?.startsWith("/portal/admin/classes")
                          ? "bg-mles-green text-white"
                          : "text-mles-green hover:bg-mles-green/10",
                      )}
                    >
                      Classes
                    </Link>
                    <Link
                      href="/portal/admin/homepage"
                      className={cn(
                        "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                        pathname?.startsWith("/portal/admin/homepage")
                          ? "bg-mles-green text-white"
                          : "text-mles-green hover:bg-mles-green/10",
                      )}
                    >
                      Homepage
                    </Link>
                    <Link
                      href="/portal/admin/photos"
                      className={cn(
                        "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                        pathname?.startsWith("/portal/admin/photos")
                          ? "bg-mles-green text-white"
                          : "text-mles-green hover:bg-mles-green/10",
                      )}
                    >
                      Event Photos
                    </Link>
                    <Link
                      href="/portal/admin/slider"
                      className={cn(
                        "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                        pathname?.startsWith("/portal/admin/slider")
                          ? "bg-mles-green text-white"
                          : "text-mles-green hover:bg-mles-green/10",
                      )}
                    >
                      Slider
                    </Link>
                  </>
                )}
                <Button variant="outline" size="sm" onClick={() => void handleLogout()}>
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </Button>
              </>
            )}
            {!session && (
              <Link
                href="/login"
                className="rounded-lg px-3 py-1.5 text-sm font-medium text-mles-green hover:bg-mles-green/10"
              >
                Sign In
              </Link>
            )}
          </nav>
        </div>
      </div>
      <div className="container-mles py-8">{children}</div>
    </div>
  );
}
