"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";

/** Compact mobile CTA — only on public browse pages */
export function MobileRegisterBar() {
  const pathname = usePathname();
  if (
    !pathname ||
    pathname.startsWith("/portal") ||
    pathname.startsWith("/register") ||
    pathname.startsWith("/login")
  ) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-mles-green/10 bg-white/95 px-3 py-2 backdrop-blur md:hidden">
      <Button asChild className="w-full" variant="gold" size="default">
        <Link href="/register">Register Now</Link>
      </Button>
    </div>
  );
}
