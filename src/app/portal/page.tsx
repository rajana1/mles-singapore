"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { siteConfig } from "@/config/site";
import { getAuthSession, getPortalPath } from "@/lib/auth";

export default function PortalHomePage() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const session = getAuthSession();
    if (session) {
      router.replace(getPortalPath(session.role));
    } else {
      setChecking(false);
    }
  }, [router]);

  if (checking) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <div className="h-8 w-8 animate-pulse rounded-full bg-mles-green/20" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl space-y-8 text-center">
      <div>
        <Badge variant="gold" className="mb-3">
          Secure portal
        </Badge>
        <h1 className="font-display text-3xl font-bold text-mles-green-dark md:text-4xl">
          {siteConfig.shortName} Portal
        </h1>
        <p className="mx-auto mt-3 text-mles-muted">
          Sign in with your user ID and password. Admin, parent, teacher and student portals are
          only visible after a successful login for that role.
        </p>
      </div>

      <Button asChild size="lg" variant="gold">
        <Link href="/login">
          <LogIn className="h-4 w-4" />
          Sign in to continue
        </Link>
      </Button>

      <p className="text-sm text-mles-muted">
        Public visitors can browse the website without signing in.{" "}
        <Link href="/" className="font-semibold text-mles-green underline">
          Return home
        </Link>
      </p>
    </div>
  );
}
