"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Clock, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { formatSg } from "@/lib/date";
import {
  canRegisterForClass,
  getPrimaryClassStatus,
  statusBadgeVariant,
} from "@/lib/statuses";
import { formatCurrency } from "@/lib/utils";
import { images } from "@/config/images";
import type { ClassItem } from "@/types";

export function ClassCard({ item }: { item: ClassItem }) {
  const status = getPrimaryClassStatus(item);
  const canRegister = canRegisterForClass(item);
  const [src, setSrc] = useState(item.image || images.education.classroom);

  return (
    <Card className="flex h-full flex-col overflow-hidden border-mles-green/10 shadow-soft transition hover:shadow-lift">
      <div className="relative aspect-[16/10] w-full shrink-0 bg-mles-cream">
        <Image
          src={src}
          alt=""
          fill
          className="object-cover"
          sizes="(max-width:768px) 100vw, 33vw"
          onError={() => setSrc(images.education.classroom)}
        />
      </div>

      <CardContent className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap gap-2">
          <Badge variant={statusBadgeVariant(status)}>{status}</Badge>
        </div>

        <div className="min-h-[4.5rem]">
          <h3 className="font-display text-lg font-semibold leading-snug text-mles-green-dark line-clamp-2">
            {item.courseName}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-mles-muted line-clamp-2">
            {item.shortDescription}
          </p>
        </div>

        <div className="mt-auto space-y-1.5 border-t border-mles-green/10 pt-3 text-sm text-mles-muted">
          <p className="flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0 text-mles-green" />
            <span className="truncate">
              {item.classDay} · {formatSg(item.startDate)}
            </span>
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-mles-green" />
            <span className="truncate">
              {item.format === "online" ? "Online" : item.locationName} ·{" "}
              {formatCurrency(item.fees)}
            </span>
          </p>
        </div>
      </CardContent>

      <CardFooter className="mt-auto gap-2 border-t border-mles-green/5 p-5 pt-4">
        <Button asChild variant="outline" className="flex-1">
          <Link href={`/classes/${item.slug}`}>Details</Link>
        </Button>
        <Button asChild variant="gold" className="flex-1" disabled={!canRegister}>
          <Link href={`/register?type=class&class=${item.slug}`}>
            {canRegister ? "Register" : "Closed"}
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
