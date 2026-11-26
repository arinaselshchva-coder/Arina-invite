import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { chapters, rsvpChapter } from "@/lib/navigation";
import {
  eventDate,
  eventTime,
  telegramChatUrl,
} from "@/lib/event";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* ─── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-end overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/hero.webp"
            alt="Лаунж в изумрудных тонах с латунными акцентами"
            fill
            priority
            sizes="100vw"
            className="hero-zoom object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/45 to-background" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/40" />
        </div>

        <div className="container flex flex-col gap-10 pb-16 pt-28 md:pb-24">
          <p className="rise flex items-center gap-4 text-xs uppercase tracking-[0.32em] text-brass">
            <span className="h-px w-10 bg-brass/60" />
            Личное приглашение
          </p>

          <div className="flex flex-col gap-6">
            <h1 className="rise rise-1 max-w-3xl font-display text-5xl leading-[1.05] text-foreground md:text-7xl">
              <span className="text-gilt">Арина</span> приглашает на свой
              день рождения
            </h1>
            <p className="rise rise-2 max-w-xl text-base leading-relaxed text-foreground/80 md:text-lg">
              Один вечер в духе сериала «Джентльмены» от Гая Ричи: изысканная
              атмосфера, утонченные наряды в стиле «Old money», развлечения для
              аристократии и ирония, за которую не стыдно. Запаситесь главным
              оружием — хорошим настроением.
            </p>
          </div>

          <div className="rise rise-3 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button
              asChild
              size="lg"
              className="h-12 px-8 font-display text-sm uppercase tracking-[0.14em]"
            >
              <Link href={rsvpChapter.href}>Заполнить анкету гостя</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 border-brass/40 px-8 font-display text-sm uppercase tracking-[0.14em] text-brass-bright hover:bg-brass/10 hover:text-brass-bright"
            >
              <Link href="/place">Читать главы</Link>
            </Button>
          </div>

          <dl className="rise rise-4 grid max-w-2xl grid-cols-1 gap-px border border-brass/15 bg-brass/15 sm:grid-cols-3">
            <div className="bg-background/85 p-5 backdrop-blur">
              <dt className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-brass">
                <Clock className="size-3.5" /> Дата
              </dt>
              <dd className="mt-2 font-display text-lg text-foreground">
                {eventDate}, {eventTime}
              </dd>
            </div>
            <div className="bg-background/85 p-5 backdrop-blur">
              <dt className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-brass">
                <MapPin className="size-3.5" /> Место
              </dt>
              <dd className="mt-2 font-display text-lg leading-snug text-foreground">
                Старинный особняк на территории отеля «Городок» в графстве
                Кохма
              </dd>
            </div>
            <div className="bg-background/85 p-5 backdrop-blur">
              <dt className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-brass">
                <Send className="size-3.5" /> Ответ
              </dt>
              <dd className="mt-2 font-display text-lg text-foreground">
                До 3 декабря
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ─── Chapters ─────────────────────────────────────────────────────── */}
      <section className="border-t border-brass/10 bg-[hsl(160_22%_4%)] py-20">
        <div className="container">
          <div className="flex flex-col gap-3">
            <p className="text-xs uppercase tracking-[0.32em] text-brass">
              Содержание
            </p>
            <h2 className="font-display text-3xl text-foreground md:text-4xl">
              Четыре главы перед праздником
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              Пролистайте главы по порядку — ознакомьтесь с планами на вечер и
              концепцией мероприятия. В конце Вас ждёт короткая анкета: она
              поможет продумать детали праздника.
            </p>
          </div>

          <div className="hairline mt-10" />

          <ol className="mt-2 divide-y divide-brass/10">
            {chapters.map((chapter) => (
              <li key={chapter.href}>
                <Link
                  href={chapter.href}
                  className="group flex flex-col gap-3 py-8 transition-colors md:flex-row md:items-center md:gap-10"
                >
                  <span className="font-display text-4xl text-brass/70 transition-colors group-hover:text-brass-bright md:w-24 md:text-5xl">
                    {chapter.numeral}
                  </span>
                  <span className="flex-1">
                    <span className="block font-display text-2xl text-foreground transition-colors group-hover:text-brass-bright md:text-3xl">
                      {chapter.title}
                    </span>
                    <span className="mt-2 block max-w-xl text-sm leading-relaxed text-muted-foreground">
                      {chapter.blurb}
                    </span>
                  </span>
                  <span className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors group-hover:text-foreground">
                    Открыть
                    <ArrowRight className="size-4 text-brass transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ─── Telegram ─────────────────────────────────────────────────────── */}
      <section className="border-t border-brass/10 py-20">
        <div className="container flex flex-col items-center gap-6 text-center">
          <p className="text-xs uppercase tracking-[0.32em] text-brass">
            Возникли вопросы?
          </p>
          <h2 className="max-w-2xl font-display text-3xl text-foreground md:text-4xl">
            Арина на связи в Telegram
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
            Если осталось что-то неясное — напишите напрямую. А лучше сразу
            заполните анкету гостя: это займёт минуту.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 border-brass/40 px-8 font-display text-sm uppercase tracking-[0.14em] text-brass-bright hover:bg-brass/10 hover:text-brass-bright"
            >
              <a href={telegramChatUrl} target="_blank" rel="noreferrer">
                <Send />
                @{telegramChatUrl.replace("https://t.me/", "")}
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              className="h-12 px-8 font-display text-sm uppercase tracking-[0.14em]"
            >
              <Link href={rsvpChapter.href}>К анкете гостя</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
