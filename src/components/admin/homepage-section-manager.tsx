"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Eye, EyeOff, ExternalLink, LayoutTemplate, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { HomepageSection } from "@/lib/homepage-server";

export function HomepageSectionManager() {
  const [sections, setSections] = useState<HomepageSection[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/homepage?t=" + Date.now(), { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load");
      setSections(data.sections || []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not load homepage layout");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function toggleSection(section: HomepageSection) {
    setSavingId(section.id);
    try {
      const res = await fetch("/api/homepage", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: section.id, enabled: !section.enabled }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Update failed");
      setSections(data.sections || []);
      toast.success(
        section.enabled
          ? `“${section.label}” hidden from homepage`
          : `“${section.label}” shown on homepage`,
      );
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not update section");
    } finally {
      setSavingId(null);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 py-16 text-mles-muted">
        <Loader2 className="h-5 w-5 animate-spin" /> Loading homepage layout…
      </div>
    );
  }

  const visible = sections.filter((s) => s.enabled).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-semibold text-mles-green-dark">
            Homepage layout
          </h2>
          <p className="mt-1 text-sm text-mles-muted">
            Show or hide sections on the front page without changing code.
            {` ${visible} of ${sections.length} sections visible.`}
          </p>
        </div>
        <Button asChild variant="outline" size="sm">
          <Link href="/" target="_blank">
            <ExternalLink className="h-4 w-4" /> View homepage
          </Link>
        </Button>
      </div>

      <ul className="space-y-3">
        {sections.map((section) => (
          <li
            key={section.id}
            className="flex flex-col gap-3 rounded-xl border border-mles-green/10 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 rounded-lg bg-mles-green/10 p-2 text-mles-green">
                <LayoutTemplate className="h-4 w-4" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold text-mles-green-dark">{section.label}</p>
                  <Badge variant={section.enabled ? "default" : "muted"}>
                    {section.enabled ? "Visible" : "Hidden"}
                  </Badge>
                </div>
                <p className="mt-1 text-sm text-mles-muted">{section.description}</p>
              </div>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={savingId === section.id}
              onClick={() => void toggleSection(section)}
            >
              {savingId === section.id ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : section.enabled ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
              {section.enabled ? "Hide" : "Show"}
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}
