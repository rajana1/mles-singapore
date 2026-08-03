"use client";

import Link from "next/link";
import { getActiveAnnouncements } from "@/data/mock";

export function AnnouncementBar() {
  const items = getActiveAnnouncements();
  if (!items.length) return null;

  const loop = [...items, ...items];

  return (
    <div className="relative z-[60] overflow-hidden bg-mles-green text-white">
      <div className="marquee py-1.5 text-xs md:text-sm">
        {loop.map((item, idx) => (
          <span key={`${item.id}-${idx}`} className="mx-6 inline-flex items-center gap-2">
            <span className="inline-block h-1 w-1 rounded-full bg-mles-gold" />
            <span>{item.text}</span>
            {item.link && (
              <Link
                href={item.link}
                className="font-semibold text-mles-gold underline-offset-2 hover:underline"
              >
                {item.linkLabel || "Learn more"}
              </Link>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
