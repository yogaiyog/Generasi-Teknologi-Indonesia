import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  badge?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  badge,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        isCenter ? "mx-auto max-w-3xl items-center text-center" : "max-w-3xl",
        className
      )}
    >
      {badge ? (
        <Badge
          variant="outline"
          className="rounded-full border-sky-200 bg-white/80 px-4 py-1 text-[0.7rem] font-semibold tracking-[0.24em] text-sky-800 uppercase"
        >
          {badge}
        </Badge>
      ) : null}
      <h2 className="font-heading text-3xl leading-tight font-semibold tracking-tight text-slate-950 sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="text-base leading-8 text-slate-600 sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
