"use client";

import Link from "next/link";
import { SliderManager } from "@/components/admin/slider-manager";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function AdminSliderPage() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-mles-green-dark md:text-3xl">
            Homepage Slider
          </h1>
          <p className="mt-1 text-mles-muted">
            Update the front-page photo slider. Upload images and they appear on the homepage.
          </p>
        </div>
        <Button asChild variant="outline">
          <Link href="/portal/admin">Back to dashboard</Link>
        </Button>
      </div>
      <Card className="p-5">
        <SliderManager />
      </Card>
    </div>
  );
}
