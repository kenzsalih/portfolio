import type { ProjectStatus } from "@/lib/project-types";
import { cn } from "@/lib/utils";

const statusClasses: Record<ProjectStatus, string> = {
  Live: "bg-success/10 text-success",
  Completed: "bg-muted text-foreground/80",
  "In progress": "bg-info/10 text-info",
  Archived: "bg-muted text-muted-foreground",
};

export function StatusBadge({ status, className }: { status: ProjectStatus; className?: string }) {
  return <Badge className={cn(statusClasses[status], className)}>{status}</Badge>;
}

export function Badge({ className, ...props }: React.ComponentPropsWithoutRef<"span">) {
  return <span className={cn("inline-flex items-center rounded-full bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent", className)} {...props} />;
}
