"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.localStorage.getItem("mles-cookies")) setVisible(true);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-20 left-4 right-4 z-50 max-w-lg rounded-2xl border border-mles-green/10 bg-white p-4 shadow-lift md:bottom-4 md:left-4">
      <p className="text-sm text-mles-muted">
        We use cookies to improve your experience. See our{" "}
        <Link href="/cookies" className="font-semibold text-mles-green underline">
          Cookie Notice
        </Link>
        .
      </p>
      <div className="mt-3 flex gap-2">
        <Button
          size="sm"
          variant="gold"
          onClick={() => {
            window.localStorage.setItem("mles-cookies", "1");
            setVisible(false);
          }}
        >
          Accept
        </Button>
        <Button size="sm" variant="outline" asChild>
          <Link href="/privacy">Privacy</Link>
        </Button>
      </div>
    </div>
  );
}
