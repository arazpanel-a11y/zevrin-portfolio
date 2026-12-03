import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("skeleton-shimmer rounded-xl", className)} />;
}

export function SectionSkeleton() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-5 py-20 sm:px-8">
      <Skeleton className="h-3 w-28" />
      <Skeleton className="h-12 w-2/3 max-w-xl" />
      <Skeleton className="h-5 w-full max-w-2xl" />
      <div className="grid gap-4 pt-8 md:grid-cols-3">
        <Skeleton className="h-44" />
        <Skeleton className="h-44" />
        <Skeleton className="h-44" />
      </div>
    </div>
  );
}
