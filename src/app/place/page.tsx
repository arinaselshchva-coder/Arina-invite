import type { Metadata } from "next";
import { Clock, MapPin, Navigation, Sparkles } from "lucide-react";

import { ChapterHeading } from "@/components/chapter-heading";
import { ChapterPager } from "@/components/chapter-pager";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  eventDate,
  eventTime,
  mapsUrl,
  telegramChatUrl,
  venueAddress,
  venueName,
} from "@/lib/event";

export const metadata: Metadata = {
  title: "Глава I · Место и время",
  description: `${venueName}, ${venueAddress}. ${eventDate}, сбор гостей в ${eventTime}.`,
};

type ScheduleItem = {
  time: string;
  title: string;
  note?: string;
  noteHref?: string;
};

const schedule: ScheduleItem[] = [
  { time: "16:30", title: "Сбор гостей", note: "welcome-напитки, знакомство, закуски" },
  { time: "18:00", title: "Основная часть вечера", note: "поздравления, программа и горячее" },
  { time: "22:00", title: "Финал вечера", note: "торт и завершение официальной части" },
  { time: "8:30", title: "Подъём", note: "для тех, кто останется с ночёвкой" },
  {
    time: "9:30–12:00",
    title: "Спа",
    note: "Что взять с собой — смотрите в третьей главе",
    noteHref: "/essentials",
  },
];

export default function PlacePage() {
  return (
    <div className="flex flex-col">
      <ChapterHeading
        numeral="I"
        title="Место и время"
        lead="Всё решено: старый добрый «Городок» в графстве Кохма. Один адрес, одна дата и никакого дресс-кода на входе — кроме хорошего настроения."
      />

      <section className="container grid gap-8 pb-16 lg:grid-cols-2 lg:gap-12">
        <div className="card-frame flex flex-col p-8 md:p-10">
          <p className="text-xs uppercase tracking-[0.28em] text-brass">
            Локация
          </p>
          <h2 className="mt-4 font-display text-3xl text-foreground md:text-4xl">
            {venueName}
          </h2>
          <p className="mt-4 flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
            <MapPin className="mt-0.5 size-4 shrink-0 text-brass" />
            {venueAddress}
          </p>
          <p className="mt-4 flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
            <Clock className="mt-0.5 size-4 shrink-0 text-brass" />
            {eventDate}, сбор гостей к {eventTime}. Просьба не опаздывать —
            welcome-зона откроется ровно в это время.
          </p>

          <Separator className="my-8 bg-brass/20" />

          <p className="text-sm leading-relaxed text-muted-foreground">
            Отель с закрытой территорией, припарковаться можно прямо у
            входа — свободных мест хватит всем.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              className="font-display uppercase tracking-[0.14em]"
            >
              <a href={mapsUrl} target="_blank" rel="noreferrer">
                <Navigation />
                Построить маршрут
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-brass/40 font-display uppercase tracking-[0.14em] text-brass-bright hover:bg-brass/10 hover:text-brass-bright"
            >
              <a
                href={telegramChatUrl}
                target="_blank"
                rel="noreferrer"
              >
                Спросить дорогу у Арины
              </a>
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className="card-frame p-8 md:p-10">
            <p className="text-xs uppercase tracking-[0.28em] text-brass">
              Программа вечера
            </p>
            <ol className="mt-6 space-y-6">
              {schedule.map((item) => (
                <li key={item.time} className="flex gap-6">
                  <span className="min-w-16 shrink-0 font-display text-xl text-brass-bright">
                    {item.time}
                  </span>
                  <span>
                    <span className="block font-display text-lg text-foreground">
                      {item.title}
                    </span>
                    {item.note ? (
                      item.noteHref ? (
                        <a
                          href={item.noteHref}
                          className="mt-1 block text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-brass-bright hover:underline"
                        >
                          {item.note}
                        </a>
                      ) : (
                        <span className="mt-1 block text-sm text-muted-foreground">
                          {item.note}
                        </span>
                      )
                    ) : null}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="card-frame flex items-start gap-4 p-8 md:p-10">
            <Sparkles className="mt-1 size-5 shrink-0 text-brass" />
            <div>
              <p className="font-display text-base text-foreground">
                Детали, которые важно знать:
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Купальники и всё для спа-зоны — на{" "}
                <a
                  href="/essentials"
                  className="text-brass-bright underline-offset-4 hover:underline"
                >
                  странице «Что взять с собой»
                </a>
                . Если едете с пересадкой или нужен трансфер — напишите Арине
                заранее, договоримся.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ChapterPager currentHref="/place" />
    </div>
  );
}
