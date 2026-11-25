import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, Sparkles } from "lucide-react";

import { ChapterHeading } from "@/components/chapter-heading";
import { ChapterPager } from "@/components/chapter-pager";
import { telegramChatUrl } from "@/lib/event";

export const metadata: Metadata = {
  title: "Глава II · Дресс-код",
  description:
    "Тематика праздника в стиле «Джентльменов»: твид, бархат, изумруд и латунь. Референсы образов для джентльменов и леди.",
};

const gentlemen = [
  "Костюм-двойка/костюм-тройка/твидовый пиджак",
  "Рубашка: однотонная, в клетку или полоску",
  "Галстук-бабочка или галстук — по желанию",
  "Карманная платок, запонки и другие латунные мелочи",
];

const ladies = [
  "Цвета: чёрный, бордо, коричневый, оливковый, бежевый, тёмно-зелёный, золотой и другие неяркие оттенки",
  "Вечернее платье или женственный брючный костюм",
  "Кольца, серьги, браслеты, жемчуг и винтажная бижутерия",
  "Бархат, шёлк, атлас и кружево приветствуются",
];

export default function DressCodePage() {
  return (
    <div className="flex flex-col">
      <ChapterHeading
        numeral="II"
        title="Дресс-код и атмосфера"
        lead="Вечер в стиле сериала «Джентльмены»: закрытый светский приём в мире элиты, торжество с безупречным вкусом, благородные оттенки вечерних нарядов, свечи, увеселительная программа и изысканные блюда."
      />

      <section className="container grid gap-8 pb-16 lg:grid-cols-2 lg:gap-12">
        <div className="card-frame overflow-hidden">
          <div className="relative aspect-[4/3]">
            <Image
              src="/dress-men.webp"
              alt="Джентльменский образ: твид, бабочка, изумрудные тона"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="p-8 md:p-10">
            <p className="text-xs uppercase tracking-[0.28em] text-brass">
              Джентльменам
            </p>
            <h2 className="mt-4 font-display text-2xl text-foreground md:text-3xl">
              Классика в стиле Old Money
            </h2>
            <ul className="mt-6 space-y-3">
              {gentlemen.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                >
                  <Check className="mt-0.5 size-4 shrink-0 text-brass" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="card-frame overflow-hidden">
          <div className="relative aspect-[4/3]">
            <Image
              src="/dress-ladies.webp"
              alt="Дамский образ: бархатное платье, винтажная бижутерия"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="p-8 md:p-10">
            <p className="text-xs uppercase tracking-[0.28em] text-brass">
              Леди
            </p>
            <h2 className="mt-4 font-display text-2xl text-foreground md:text-3xl">
              Вечерняя роскошь
            </h2>
            <ul className="mt-6 space-y-3">
              {ladies.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                >
                  <Check className="mt-0.5 size-4 shrink-0 text-brass" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container grid gap-8 pb-16 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
        <div className="card-frame overflow-hidden">
          <div className="relative aspect-[16/9]">
            <Image
              src="/decor.webp"
              alt="Украшение зала: изумрудный бархат, латунь, свечи"
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="p-8 md:p-10">
            <p className="text-xs uppercase tracking-[0.28em] text-brass">
              Атмосфера
            </p>
            <h2 className="mt-4 font-display text-2xl text-foreground md:text-3xl">
              Как будет выглядеть вечер
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Продуманные эстетические детали, свечи, реквизит в духе
              английской модной аристократии, именные карточки — как в клубе,
              куда пускают только своих. Фотозона и джаз на фоне — всё это
              создаст атмосферу вечера, который запомнится на долгие годы.
            </p>
          </div>
        </div>

        <div className="card-frame flex flex-col p-8 md:p-10">
          <Sparkles className="size-5 text-brass" />
          <h2 className="mt-5 font-display text-2xl text-foreground">
            Небольшая просьба
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Хотите прийти в образе «понаглее» — кепка-восьмиклинка, трость,
            нестандартный акцент? Делайте. Это в духе вечера. Если сомневаетесь,
            что сочетается с темой, — напишите Арине, подскажет.
          </p>
          <a
            href={telegramChatUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm text-brass-bright underline-offset-4 hover:underline"
          >
            Обсудить образ в Telegram
          </a>
          <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
            Дальше —{" "}
            <Link
              href="/essentials"
              className="text-brass-bright underline-offset-4 hover:underline"
            >
              что взять с собой
            </Link>
            .
          </p>
        </div>
      </section>

      <ChapterPager currentHref="/dress-code" />
    </div>
  );
}
