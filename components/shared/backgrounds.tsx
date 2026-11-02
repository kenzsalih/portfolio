import { cn } from "@/lib/utils";

export function SoftGrid({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 surface-grid [mask-image:linear-gradient(to_bottom,black,transparent)]", className)} {...props} />;
}

export function AmbientGlow({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return <div aria-hidden="true" className={cn("pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-accent/10 blur-3xl", className)} {...props} />;
}

export function NoiseOverlay({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 opacity-[0.035] surface-noise", className)} {...props} />;
}
