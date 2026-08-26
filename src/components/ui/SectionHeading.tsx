import { cn } from "@/lib/cn";

export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  as: Tag = "h2",
  id,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  light?: boolean;
  as?: "h1" | "h2" | "h3";
  id?: string;
}) {
  return (
    <div className="max-w-2xl">
      {eyebrow ? (
        <p
          className={cn(
            "mb-3 text-[0.7rem] font-medium uppercase tracking-[0.28em]",
            light ? "text-gold-soft" : "text-accent",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <Tag
        id={id}
        className={cn(
          "font-display text-3xl leading-tight sm:text-4xl lg:text-[2.6rem]",
          light ? "text-ivory" : "text-navy",
        )}
      >
        {title}
      </Tag>
      {description ? (
        <p className={cn("mt-4 text-base leading-relaxed", light ? "text-ivory/75" : "text-muted")}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
