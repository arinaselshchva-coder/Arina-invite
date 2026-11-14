import { cn } from "@/lib/utils";

export function ChapterHeading({
  numeral,
  title,
  lead,
  className,
}: {
  numeral: string;
  title: string;
  lead?: string;
  className?: string;
}) {
  return (
    <header className={cn("container pb-12 pt-14 md:pb-16 md:pt-20", className)}>
      <p className="rise flex items-center gap-4 text-xs uppercase tracking-[0.32em] text-brass">
        <span className="h-px w-10 bg-brass/60" />
        Глава {numeral}
      </p>
      <h1 className="rise rise-1 mt-6 font-display text-4xl leading-[1.08] text-foreground md:text-6xl">
        <span className="text-gilt">{title}</span>
      </h1>
      {lead ? (
        <p className="rise rise-2 mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          {lead}
        </p>
      ) : null}
    </header>
  );
}
