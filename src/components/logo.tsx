import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "grid size-9 shrink-0 place-items-center border border-brass/45 bg-brass/10 font-display text-lg leading-none text-brass-bright shadow-[inset_0_0_0_1px_hsl(0_0%_100%/0.04)]",
        className
      )}
      aria-hidden="true"
    >
      A
    </span>
  );
}
