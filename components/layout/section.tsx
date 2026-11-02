import { cn } from "@/lib/utils";

type SectionProps = React.ComponentPropsWithoutRef<"section"> & { spacing?: "default" | "compact" | "generous" };

export function Section({ className, spacing = "default", ...props }: SectionProps) {
  const spacingClasses = { compact: "py-12 sm:py-16", default: "py-16 sm:py-24 lg:py-32", generous: "py-24 sm:py-32 lg:py-40" };
  return <section className={cn("relative", spacingClasses[spacing], className)} {...props} />;
}
