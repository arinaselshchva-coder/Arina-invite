import Link from "next/link";
import { Camera, Clock, MapPin, Send } from "lucide-react";

import { Logo } from "@/components/logo";
import { chapters } from "@/lib/navigation";
import {
  eventDate,
  eventTime,
  telegramChatUrl,
  venueAddress,
  venueName,
} from "@/lib/event";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-brass/15 bg-gradient-to-b from-background to-[hsl(160_22%_4%)]">
      <div className="container grid gap-12 py-14 md:grid-cols-[1.3fr_1fr_1.1fr]">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <Logo />
            <span className="flex flex-col leading-tight">
              <span className="font-display text-lg tracking-[0.08em] text-foreground">
                Арина
              </span>
              <span className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
                день рождения
              </span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Приглашение в стиле сериала «Джентльмены»: бархат, золото и
            немного джаза. Читайте главы внимательно — и до встречи 20 декабря.
          </p>
        </div>

        <nav aria-label="Главы приглашения">
          <p className="text-xs uppercase tracking-[0.24em] text-brass">
            Главы
          </p>
          <ul className="mt-5 space-y-3">
            {chapters.map((chapter) => (
              <li key={chapter.href}>
                <Link
                  href={chapter.href}
                  className="group flex items-baseline gap-3 text-sm text-foreground/80 transition-colors hover:text-foreground"
                >
                  <span className="font-display text-xs text-brass">
                    {chapter.numeral}
                  </span>
                  <span className="group-hover:text-brass-bright">
                    {chapter.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/photos"
            className="group mt-6 flex items-center gap-3 text-sm text-foreground/80 transition-colors hover:text-foreground"
          >
            <Camera className="size-4 text-brass" />
            <span className="group-hover:text-brass-bright">Референсы</span>
          </Link>
        </nav>

        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-brass">
            Куда и когда
          </p>
          <ul className="mt-5 space-y-4 text-sm text-muted-foreground">
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-brass" />
              <span>
                {eventDate}, сбор гостей в {eventTime}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brass" />
              <span>
                {venueName}
                <br />
                {venueAddress}
              </span>
            </li>
          </ul>
          <a
            href={telegramChatUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 border border-brass/40 px-4 py-2 text-sm text-brass-bright transition-colors hover:bg-brass/10"
          >
            <Send className="size-4" />
            Telegram: @arinalatkova
          </a>
        </div>
      </div>

      <div className="hairline" />
      <div className="container flex flex-col gap-2 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <span>© Арина · {eventDate} · г. Кохма</span>
        <span className="font-display italic tracking-wide">
          Джентльмены не опаздывают к 16:30
        </span>
      </div>
    </footer>
  );
}
