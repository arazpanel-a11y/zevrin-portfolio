import { FileSearch } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function EmptyState({
  title,
  description,
  icon: Icon = FileSearch,
  className,
}: {
  title: string;
  description?: string;
  icon?: LucideIcon;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex min-h-48 flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-surface/55 px-6 py-10 text-center",
        className,
      )}
    >
      <span className="mb-4 grid size-12 place-items-center rounded-2xl border border-border bg-surface-raised text-muted-foreground">
        <Icon size={20} aria-hidden="true" />
      </span>
      <h3 className="text-base font-semibold text-foreground">{title}</h3>
      {description ? (
        <p className="mt-2 max-w-md text-sm leading-7 text-muted-foreground">{description}</p>
      ) : null}
    </div>
  );
}
