import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Camera, Flower2, Send, Shirt } from "lucide-react";

import { telegramChatUrl } from "@/lib/event";

export const metadata: Metadata = {
  title: "Референсы · Приглашение Арины",
  description:
    "Визуальные референсы вечера в стиле «Джентльменов»: образы, детали и атмосфера — подсказки для наряда.",
};

type Reference = { src: string; alt: string; caption?: string };

// Чтобы добавить референсы: положите файлы в папку public/references и
// допишите строки вида { src: "/references/имя-файла.jpg", alt: "Описание" }
// в нужный список — looks для образов, flowers для цветов.
const looks: Reference[] = [
  {
    src: "/references/look-1.jpg",
    alt: "Элегантный вечерний образ в духе голливудского чёрного галстука",
  },
  {
    src: "/references/look-2.jpg",
    alt: "Наряд гостя в винных оттенках — коктейльный дресс-код",
  },
  {
    src: "/references/look-3.jpg",
    alt: "Сочетание бордового и коричневого в образе гостя",
  },
  {
    src: "/references/look-4.jpg",
    alt: "Осенняя палитра в деталях наряда",
  },
  {
    src: "/references/look-5.jpg",
    alt: "Вечерний образ в тёплых тонах",
  },
];
const flowers: Reference[] = [
  {
    src: "/references/flower-2.jpg",
    alt: "Небольшой букет с колокольчиками",
  },
  {
    src: "/references/flower-3.jpg",
    alt: "Нежно-розовый букет с пышными бутонами",
  },
  {
    src: "/references/flower-4.jpg",
    alt: "Яркий разноцветный букет",
  },
  {
    src: "/references/flower-1.jpg",
    alt: "Нежный букет в розовых тонах",
  },
];

function ReferenceGrid({ items }: { items: Reference[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((reference) => (
        <figure key={reference.src} className="card-frame overflow-hidden">
          <div className="relative aspect-[4/5]">
            <Image
              src={reference.src}
              alt={reference.alt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          {reference.caption ? (
            <figcaption className="p-4 text-sm leading-relaxed text-muted-foreground">
              {reference.caption}
            </figcaption>
          ) : null}
        </figure>
      ))}
    </div>
  );
}

function ReferenceHint({ text }: { text: string }) {
  return (
    <div className="card-frame flex items-center gap-4 p-6">
      <span className="grid size-10 shrink-0 place-items-center border border-brass/40 bg-brass/10">
        <Camera className="size-5 text-brass-bright" />
      </span>
      <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
    </div>
  );
}

export default function PhotosPage() {
  return (
    <div className="flex flex-col">
      <header className="container pb-12 pt-14 md:pb-16 md:pt-20">
        <p className="rise flex items-center gap-4 text-xs uppercase tracking-[0.32em] text-brass">
          <span className="h-px w-10 bg-brass/60" />
          Референсы
        </p>
        <h1 className="rise rise-1 mt-6 font-display text-4xl leading-[1.08] text-foreground md:text-6xl">
          <span className="text-gilt">Референсы</span>
        </h1>
        <p className="rise rise-2 mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          Визуальные подсказки по образам, атмосфере и выбору букета — чтобы
          собраться на праздник было легче.
        </p>
      </header>

      <section className="container pb-14">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <p className="flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-brass">
              <Shirt className="size-4 text-brass-bright" />
              1 · Образы
            </p>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Вдохновение для нарядов: твид, бархат и изумруд — настроение
              вечера в духе «Джентльменов». Напоминаю, что подробное описание
              дресс-кода вы можете прочитать во{" "}
              <Link
                href="/dress-code"
                className="text-brass-bright underline-offset-4 hover:underline"
              >
                второй главе
              </Link>
              .
            </p>
          </div>
          {looks.length > 0 ? (
            <ReferenceGrid items={looks} />
          ) : (
            <ReferenceHint text="Картинки-подсказки по образам появятся здесь — чтобы было проще выбрать наряд." />
          )}
        </div>
      </section>

      <section className="container pb-16">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <p className="flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-brass">
              <Flower2 className="size-4 text-brass-bright" />
              2 · Цветы
            </p>
            <div className="card-frame max-w-2xl p-6 md:p-8">
              <p className="text-sm leading-relaxed text-foreground/90 md:text-base">
                Дорогие друзья, вы, безусловно, можете выбрать цветы на свой
                вкус, но вот небольшая подсказка для вас. И, пожалуйста, не
                добавляйте в букет гипсофилы, хризантемы и герберы — эти цветы
                не в моём вкусе. Спасибо!
              </p>
            </div>
          </div>
          {flowers.length > 0 ? (
            <ReferenceGrid items={flowers} />
          ) : (
            <ReferenceHint text="Идеи для букетов появятся здесь — подсказки для тех, кто дарит цветы." />
          )}
        </div>
      </section>

      <section className="container pb-20">
        <div className="card-frame mx-auto flex max-w-2xl flex-col items-center gap-5 p-10 text-center">
          <h2 className="font-display text-2xl text-foreground md:text-3xl">
            Обсудить образ или букет
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Если хотите согласовать наряд или подарок заранее — напишите
            Арине, она подскажет. Люблю вас!
          </p>
          <a
            href={telegramChatUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center gap-2 border border-brass/40 px-6 py-3 font-display text-sm uppercase tracking-[0.14em] text-brass-bright transition-colors hover:bg-brass/10"
          >
            <Send className="size-4" />
            Написать Арине
          </a>
        </div>
      </section>
    </div>
  );
}
