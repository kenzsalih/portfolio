import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: React.ComponentPropsWithoutRef<"span">) {
  return <span className={cn("inline-flex items-center rounded-full bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent", className)} {...props} />;
}
