import { cn } from "@/lib/utils";

type MaxWidthProps = React.ComponentPropsWithoutRef<"div"> & { size?: "prose" | "content" | "wide" };

export function MaxWidth({ className, size = "content", ...props }: MaxWidthProps) {
  const sizes = { prose: "max-w-2xl", content: "max-w-content", wide: "max-w-wide" };
  return <div className={cn("w-full", sizes[size], className)} {...props} />;
}
