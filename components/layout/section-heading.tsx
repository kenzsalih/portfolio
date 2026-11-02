import { cn } from "@/lib/utils";

type SectionHeadingProps = { eyebrow?: string; title: string; description?: string; align?: "left" | "center"; className?: string };

export function SectionHeading({ eyebrow, title, description, align = "left", className }: SectionHeadingProps) {
  return <header className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
    {eyebrow ? <p className="type-eyebrow mb-4">{eyebrow}</p> : null}
    <h2 className="type-heading text-balance">{title}</h2>
    {description ? <p className="type-body mt-4 text-pretty">{description}</p> : null}
  </header>;
}
