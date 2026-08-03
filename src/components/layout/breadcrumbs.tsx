import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-mles-muted">
      <ol className="flex flex-wrap items-center gap-1">
        <li>
          <Link href="/" className="hover:text-mles-green">
            Home
          </Link>
        </li>
        {items.map((item, i) => (
          <li key={item.label} className="inline-flex items-center gap-1">
            <ChevronRight className="h-3.5 w-3.5" />
            {item.href && i < items.length - 1 ? (
              <Link href={item.href} className="hover:text-mles-green">
                {item.label}
              </Link>
            ) : (
              <span className="font-medium text-mles-green">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
