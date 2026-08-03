"use client";

import Link from "next/link";
import { HomepageSectionManager } from "@/components/admin/homepage-section-manager";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function AdminHomepagePage() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-mles-green-dark md:text-3xl">
            Homepage Layout
          </h1>
          <p className="mt-1 text-mles-muted">
            Show or hide homepage sections. Changes apply immediately on the front page.
          </p>
        </div>
        <Button asChild variant="outline">
          <Link href="/portal/admin">Back to dashboard</Link>
        </Button>
      </div>
      <Card className="p-5">
        <HomepageSectionManager />
      </Card>
    </div>
  );
}
