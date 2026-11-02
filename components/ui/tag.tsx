import { cn } from "@/lib/utils";

export function Tag({ className, ...props }: React.ComponentPropsWithoutRef<"span">) {
  return <span className={cn("inline-flex items-center rounded-md border border-border bg-card px-2.5 py-1 text-xs font-medium text-muted-foreground", className)} {...props} />;
}
