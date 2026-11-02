import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = React.ComponentPropsWithoutRef<"button"> & { variant?: "primary" | "secondary" | "ghost" | "destructive"; size?: "sm" | "md" | "lg" };

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button({ className, variant = "primary", size = "md", type = "button", ...props }, ref) {
  const variants = { primary: "bg-accent text-accent-foreground shadow-soft hover:bg-accent/90", secondary: "bg-muted text-foreground hover:bg-muted/70", ghost: "hover:bg-muted text-foreground", destructive: "bg-destructive text-white hover:bg-destructive/90" };
  const sizes = { sm: "h-9 px-3 text-sm", md: "h-10 px-4 text-sm", lg: "h-12 px-5 text-base" };
  return <button ref={ref} type={type} className={cn("inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-[transform,background-color,box-shadow] duration-base ease-out-expo hover:-translate-y-0.5 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50", variants[variant], sizes[size], className)} {...props} />;
});
