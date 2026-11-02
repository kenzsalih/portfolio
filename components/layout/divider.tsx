import { cn } from "@/lib/utils";

export function Divider({ className, ...props }: React.ComponentPropsWithoutRef<"hr">) {
  return <hr className={cn("border-0 border-t border-border", className)} {...props} />;
}
