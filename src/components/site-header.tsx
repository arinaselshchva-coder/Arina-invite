"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Camera, Menu, Send } from "lucide-react";

import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { chapters, rsvpChapter } from "@/lib/navigation";
import { telegramChatUrl } from "@/lib/event";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-brass/15 bg-background/85 backdrop-blur">
      <div className="h-px bg-gradient-to-r from-transparent via-brass/50 to-transparent" />
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          <Logo />
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="font-display text-base tracking-[0.08em] text-foreground">
              Арина
            </span>
            <span className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
              день рождения
            </span>
          </span>
        </Link>

        <nav
          aria-label="Главы приглашения"
          className="hidden items-center gap-7 lg:flex"
        >
          {chapters.map((chapter) => (
            <Link
              key={chapter.href}
              href={chapter.href}
              aria-current={isActive(chapter.href) ? "page" : undefined}
              className={cn(
                "flex items-baseline gap-2 text-xs font-medium uppercase tracking-[0.18em] transition-colors",
                isActive(chapter.href)
                  ? "text-brass-bright"
                  : "text-foreground/70 hover:text-foreground"
              )}
            >
              <span className="font-display text-[11px] text-brass">
                {chapter.numeral}
              </span>
              {chapter.short}
            </Link>
          ))}
          <Link
            href="/photos"
            aria-current={isActive("/photos") ? "page" : undefined}
            className={cn(
              "flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] transition-colors",
              isActive("/photos")
                ? "text-brass-bright"
                : "text-foreground/70 hover:text-foreground"
            )}
          >
            <Camera className="size-3.5 text-brass" />
            Референсы
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Button
            asChild
            size="sm"
            className="hidden font-display uppercase tracking-[0.14em] md:inline-flex"
          >
            <Link href={rsvpChapter.href}>{rsvpChapter.short}</Link>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                aria-label="Открыть меню"
                className="lg:hidden"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-full border-l border-brass/20 bg-card sm:max-w-xs"
            >
              <SheetHeader>
                <SheetTitle className="font-display text-lg tracking-[0.06em] text-foreground">
                  Главы приглашения
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Главы приглашения" className="mt-6 flex flex-col">
                {chapters.map((chapter) => (
                  <SheetClose asChild key={chapter.href}>
                    <Link
                      href={chapter.href}
                      className={cn(
                        "-mx-2 flex items-baseline gap-3 rounded-sm border-l-2 px-3 py-3 transition-colors",
                        isActive(chapter.href)
                          ? "border-brass bg-brass/10"
                          : "border-transparent hover:bg-accent"
                      )}
                    >
                      <span className="font-display text-sm text-brass">
                        {chapter.numeral}
                      </span>
                      <span className="flex flex-col gap-1">
                        <span className="font-display text-base text-foreground">
                          {chapter.title}
                        </span>
                        <span className="text-xs leading-relaxed text-muted-foreground">
                          {chapter.blurb}
                        </span>
                      </span>
                    </Link>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Link
                    href="/photos"
                    className={cn(
                      "-mx-2 flex items-baseline gap-3 rounded-sm border-l-2 px-3 py-3 transition-colors",
                      isActive("/photos")
                        ? "border-brass bg-brass/10"
                        : "border-transparent hover:bg-accent"
                    )}
                  >
                    <Camera className="mt-1 size-4 shrink-0 text-brass" />
                    <span className="flex flex-col gap-1">
                      <span className="font-display text-base text-foreground">
                        Референсы
                      </span>
                      <span className="text-xs leading-relaxed text-muted-foreground">
                        Визуальные подсказки по образам и атмосфере вечера
                      </span>
                    </span>
                  </Link>
                </SheetClose>
              </nav>
              <div className="hairline my-6" />
              <a
                href={telegramChatUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Send className="size-4 text-brass" />
                <span>
                  Написать Арине{" "}
                  <span className="text-foreground">@arinalatkova</span>
                </span>
              </a>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
