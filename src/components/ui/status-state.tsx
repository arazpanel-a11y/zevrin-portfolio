import type { ReactNode } from "react";
import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import { cn } from "@/lib/utils";

const styles = {
  info: { Icon: Info, className: "border-border bg-surface text-muted-foreground" },
  success: { Icon: CheckCircle2, className: "border-emerald-500/25 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400" },
  error: { Icon: AlertCircle, className: "border-destructive/25 bg-destructive/5 text-destructive" },
};

export function StatusState({
  status = "info",
  title,
  children,
}: {
  status?: keyof typeof styles;
  title: string;
  children?: ReactNode;
}) {
  const { Icon, className } = styles[status];
  return (
    <div className={cn("flex gap-3 rounded-2xl border p-4", className)} role={status === "error" ? "alert" : "status"}>
      <Icon className="mt-0.5 shrink-0" size={18} aria-hidden="true" />
      <div>
        <p className="font-semibold">{title}</p>
        {children ? <div className="mt-1 text-sm leading-6 opacity-85">{children}</div> : null}
      </div>
    </div>
  );
}
