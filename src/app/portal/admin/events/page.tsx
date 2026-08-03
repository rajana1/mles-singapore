"use client";

import Link from "next/link";
import { EventManager } from "@/components/admin/event-manager";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function AdminEventsPage() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-mles-green-dark md:text-3xl">
            Manage Events
          </h1>
          <p className="mt-1 text-mles-muted">
            Add events, publish them, and they appear on the public Events page.
          </p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline">
            <Link href="/events" target="_blank">
              Public Events
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/portal/admin">Dashboard</Link>
          </Button>
        </div>
      </div>
      <Card className="p-5">
        <EventManager />
      </Card>
    </div>
  );
}
