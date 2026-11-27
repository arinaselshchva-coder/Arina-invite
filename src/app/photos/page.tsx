import type { Metadata } from "next";
import Image from "next/image";
import { Camera, Send } from "lucide-react";

import { telegramChatUrl } from "@/lib/event";

export const metadata: Metadata = {
  title: "Фотографии · Приглашение Арины",
  description:
    "Фотоальбом праздника: снимки вечера в стиле «Джентльменов» появятся здесь после торжества.",
};

type Photo = { src: string; alt: string; caption?: string };

// Чтобы добавить снимки: положите файлы в папку public/photos и допишите
// строки вида { src: "/photos/имя-файла.jpg", alt: "Описание снимка" }.
const photos: Photo[] = [];

export default function PhotosPage() {
  return (
    <div className="flex flex-col">
      <header className="container pb-12 pt-14 md:pb-16 md:pt-20">
        <p className="rise flex items-center gap-4 text-xs uppercase tracking-[0.32em] text-brass">
          <span className="h-px w-10 bg-brass/60" />
          Фотографии
        </p>
        <h1 className="rise rise-1 mt-6 font-display text-4xl leading-[1.08] text-foreground md:text-6xl">
          <span className="text-gilt">Альбом вечера</span>
        </h1>
        <p className="rise rise-2 mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          После праздника на этой странице появится альбом: атмосферные кадры
          вечера, фотозона и общее фото с тортом.
        </p>
      </header>

      <section className="container pb-16">
        {photos.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo) => (
              <figure key={photo.src} className="card-frame overflow-hidden">
                <div className="relative aspect-[4/5]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                {photo.caption ? (
                  <figcaption className="p-4 text-sm leading-relaxed text-muted-foreground">
                    {photo.caption}
                  </figcaption>
                ) : null}
              </figure>
            ))}
          </div>
        ) : (
          <div className="card-frame mx-auto flex max-w-2xl flex-col items-center gap-5 p-10 text-center">
            <span className="grid size-12 place-items-center border border-brass/40 bg-brass/10">
              <Camera className="size-6 text-brass-bright" />
            </span>
            <h2 className="font-display text-2xl text-foreground md:text-3xl">
              Альбом на подходе
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Снимки появятся здесь после праздника — заглядывайте позже, будет
              что вспомнить. А если у вас есть удачные кадры, пришлите их
              Арине: они пополнят альбом.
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
        )}
      </section>
    </div>
  );
}
