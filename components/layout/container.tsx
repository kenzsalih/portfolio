import { cn } from "@/lib/utils";

type ContainerProps = React.ComponentPropsWithoutRef<"div"> & { size?: "content" | "wide" };

export function Container({ className, size = "content", ...props }: ContainerProps) {
  return <div className={cn("mx-auto w-full px-5 sm:px-8 lg:px-10", size === "content" ? "max-w-content" : "max-w-wide", className)} {...props} />;
}
