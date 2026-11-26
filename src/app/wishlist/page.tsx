import type { Metadata } from "next";
import { ExternalLink, Gift, Send } from "lucide-react";

import { ChapterHeading } from "@/components/chapter-heading";
import { ChapterPager } from "@/components/chapter-pager";
import { telegramChatUrl, wishlistUrl } from "@/lib/event";

export const metadata: Metadata = {
  title: "Глава IV · Вишлист",
  description:
    "Список идей для подарка: выбирайте, не гадая. Ссылка на вишлист Арины.",
};

export default function WishlistPage() {
  return (
    <div className="flex flex-col">
      <ChapterHeading
        numeral="IV"
        title="Вишлист"
        lead="Джентльмены дарят то, что действительно нужно. Загляните в список идей — выбирайте, не гадая."
      />

      <section className="container pb-8">
        <div className="card-frame mx-auto flex max-w-2xl flex-col items-center gap-5 p-10 text-center">
          <span className="grid size-12 place-items-center border border-brass/40 bg-brass/10">
            <Gift className="size-6 text-brass-bright" />
          </span>
          {wishlistUrl ? (
            <>
              <h2 className="font-display text-2xl text-foreground md:text-3xl">
                Список уже собран
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                Выберите то, что отзовётся, — подарок попадёт в точку.
              </p>
              <a
                href={wishlistUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-2 border border-brass/40 px-6 py-3 font-display text-sm uppercase tracking-[0.14em] text-brass-bright transition-colors hover:bg-brass/10"
              >
                <ExternalLink className="size-4" />
                Открыть вишлист
              </a>
            </>
          ) : (
            <>
              <h2 className="font-display text-2xl text-foreground md:text-3xl">
                Список на подходе
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                Арина собирает идеи — ссылка на вишлист появится на этом месте
                незадолго до праздника. А пока подарок можно обсудить напрямую.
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
            </>
          )}
        </div>
      </section>

      <section className="container pb-16">
        <div className="card-frame mx-auto max-w-2xl p-8 md:p-10">
          <p className="text-xs uppercase tracking-[0.28em] text-brass">
            Пара слов от Арины
          </p>
          <p className="mt-6 font-display text-lg leading-relaxed text-foreground md:text-xl">
            Хочется, чтобы выбранный из вишлиста подарок вам отозвался. А если
            ничего не приглянулось или всё разобрали — пожалуйста, не считайте
            дурным тоном подарить банкноты. Я очень люблю сюрпризы, но в
            вопросе приобретения вещей всегда чётко знаю, что мне нужно.
          </p>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            А вообще напоминаю: главный подарок — это ваше присутствие и ваше
            удовольствие от вечера. Я делаю этот праздник не только для себя,
            но и для вас, чтобы мы дружно могли абстрагироваться от будничной
            суеты ради отдыха и чудесных воспоминаний.
          </p>
        </div>
      </section>

      <ChapterPager currentHref="/wishlist" />
    </div>
  );
}
