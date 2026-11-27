import type { Metadata } from "next";
import Image from "next/image";
import { Camera, Send } from "lucide-react";

import { telegramChatUrl } from "@/lib/event";

export const metadata: Metadata = {
  title: "Референсы · Приглашение Арины",
  description:
    "Визуальные референсы вечера в стиле «Джентльменов»: образы, детали и атмосфера — подсказки для наряда.",
};

type Reference = { src: string; alt: string; caption?: string };

// Чтобы добавить референсы: положите файлы в папку public/references и
// допишите строки вида { src: "/references/имя-файла.jpg", alt: "Описание" }.
const references: Reference[] = [];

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
          Визуальные подсказки по образам и атмосфере вечера: твид, бархат,
          изумруд и другие детали в духе «Джентльменов» — чтобы собраться было
          проще.
        </p>
      </header>

      <section className="container pb-16">
        {references.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {references.map((reference) => (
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
        ) : (
          <div className="card-frame mx-auto flex max-w-2xl flex-col items-center gap-5 p-10 text-center">
            <span className="grid size-12 place-items-center border border-brass/40 bg-brass/10">
              <Camera className="size-6 text-brass-bright" />
            </span>
            <h2 className="font-display text-2xl text-foreground md:text-3xl">
              Референсы на подходе
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Картинки-подсказки по образам и атмосфере появятся на этой
              странице — чтобы было проще выбрать наряд. А если хотите
              обсудить образ заранее, напишите Арине.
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
