import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { chapters } from "@/lib/navigation";

export function ChapterPager({ currentHref }: { currentHref: string }) {
  const index = chapters.findIndex((chapter) => chapter.href === currentHref);
  if (index === -1) return null;

  const prev = index > 0 ? chapters[index - 1] : null;
  const next = index < chapters.length - 1 ? chapters[index + 1] : null;

  return (
    <nav
      aria-label="Навигация по главам"
      className="grid border-t border-brass/10 bg-brass/10 sm:grid-cols-2"
    >
      {prev ? (
        <Link
          href={prev.href}
          className="group flex flex-col gap-2 bg-background p-8 transition-colors hover:bg-card"
        >
          <span className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-muted-foreground transition-colors group-hover:text-brass">
            <ArrowLeft className="size-4" />
            Глава {prev.numeral}
          </span>
          <span className="font-display text-2xl text-foreground transition-colors group-hover:text-brass-bright">
            {prev.title}
          </span>
        </Link>
      ) : (
        <span className="hidden bg-background sm:block" />
      )}
      {next ? (
        <Link
          href={next.href}
          className="group flex flex-col items-end gap-2 bg-background p-8 text-right transition-colors hover:bg-card"
        >
          <span className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-muted-foreground transition-colors group-hover:text-brass">
            Глава {next.numeral}
            <ArrowRight className="size-4" />
          </span>
          <span className="font-display text-2xl text-foreground transition-colors group-hover:text-brass-bright">
            {next.title}
          </span>
        </Link>
      ) : (
        <span className="hidden bg-background sm:block" />
      )}
    </nav>
  );
}
