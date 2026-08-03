import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-8 max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-mles-gold-dark">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl font-bold text-mles-green-dark md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base text-mles-muted md:text-lg">{description}</p>
      )}
    </div>
  );
}
