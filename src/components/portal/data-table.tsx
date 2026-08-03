"use client";

import { useMemo, useState } from "react";
import { Download, Search } from "lucide-react";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { exportCsv } from "@/lib/auth";
import { cn } from "@/lib/utils";

export interface DataTableColumn<T> {
  key: keyof T | string;
  header: string;
  render?: (row: T) => React.ReactNode;
  searchValue?: (row: T) => string;
}

interface DataTableProps<T extends Record<string, unknown>> {
  title: string;
  data: T[];
  columns: DataTableColumn<T>[];
  searchPlaceholder?: string;
  exportFilename?: string;
  className?: string;
}

export function DataTable<T extends Record<string, unknown>>({
  title,
  data,
  columns,
  searchPlaceholder = "Search…",
  exportFilename,
  className,
}: DataTableProps<T>) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return data;
    return data.filter((row) =>
      columns.some((col) => {
        const val = col.searchValue
          ? col.searchValue(row)
          : String(row[col.key as keyof T] ?? "");
        return val.toLowerCase().includes(q);
      }),
    );
  }, [data, columns, query]);

  const handleExport = () => {
    const headers = columns.map((c) => c.header);
    const rows = filtered.map((row) =>
      columns.map((col) => {
        const val = row[col.key as keyof T];
        return val != null ? String(val) : "";
      }),
    );
    exportCsv(exportFilename ?? `${title.toLowerCase().replace(/\s+/g, "-")}.csv`, headers, rows);
  };

  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="font-display text-lg font-semibold text-mles-green-dark">
          {title}
        </h3>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mles-muted" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="pl-9 sm:w-64"
            />
          </div>
          <Button variant="outline" size="sm" onClick={handleExport}>
            <Download className="h-4 w-4" />
            Export CSV
          </Button>
        </div>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-mles-green/10 shadow-soft">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-mles-cream/80">
            <tr>
              {columns.map((col) => (
                <th
                  key={String(col.key)}
                  className="px-4 py-3 font-semibold text-mles-green-dark"
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-8 text-center text-mles-muted"
                >
                  No results found.
                </td>
              </tr>
            ) : (
              filtered.map((row, i) => (
                <tr
                  key={i}
                  className="border-t border-mles-green/5 hover:bg-mles-green/5"
                >
                  {columns.map((col) => (
                    <td key={String(col.key)} className="px-4 py-3 text-mles-ink">
                      {col.render
                        ? col.render(row)
                        : String(row[col.key as keyof T] ?? "—")}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-mles-muted">
        Showing {filtered.length} of {data.length} records
      </p>
    </div>
  );
}

export function StatusBadge({
  status,
  variant,
}: {
  status: string;
  variant?: BadgeProps["variant"];
}) {
  return <Badge variant={variant ?? "default"}>{status}</Badge>;
}
