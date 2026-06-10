import { Card, CardContent } from "@/components/ui/card";
import { IconItem } from "@/lib/landing-content";
import { cn } from "@/lib/utils";

type IconCardGridProps = {
  items: IconItem[];
  columns?: "two" | "three" | "four";
  tone?: "light" | "dark";
};

const columnMap = {
  two: "md:grid-cols-2",
  three: "md:grid-cols-2 xl:grid-cols-3",
  four: "md:grid-cols-2 xl:grid-cols-4",
};

export function IconCardGrid({
  items,
  columns = "three",
  tone = "light",
}: IconCardGridProps) {
  const isDark = tone === "dark";

  return (
    <div className={`grid gap-5 ${columnMap[columns]}`}>
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <Card
            key={item.title}
            className={cn(
              "shadow-[0_20px_60px_-32px_rgba(15,23,42,0.35)]",
              isDark
                ? "border-white/10 bg-white/5 text-white shadow-none"
                : "border-slate-200 bg-white/90"
            )}
          >
            <CardContent className="flex h-full flex-col gap-5 p-6">
              <div
                className={cn(
                  "flex size-12 items-center justify-center rounded-2xl",
                  isDark ? "bg-sky-400/15 text-sky-300" : "bg-sky-100 text-sky-700"
                )}
              >
                <Icon className="size-5" />
              </div>
              <div className="space-y-3">
                <h3
                  className={cn(
                    "font-heading text-xl font-semibold tracking-tight",
                    isDark ? "text-white" : "text-slate-950"
                  )}
                >
                  {item.title}
                </h3>
                <p
                  className={cn(
                    "text-sm leading-7 sm:text-base",
                    isDark ? "text-slate-300" : "text-slate-600"
                  )}
                >
                  {item.description}
                </p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
