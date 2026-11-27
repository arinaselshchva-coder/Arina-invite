import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";

import { ChapterHeading } from "@/components/chapter-heading";
import { ChapterPager } from "@/components/chapter-pager";

export const metadata: Metadata = {
  title: "Глава III · Что взять с собой",
  description:
    "Короткий список вещей для спа-вечера: купальник, сменная одежда и хорошее настроение.",
};

const must = [
  {
    title: "Купальник",
    note: "спа-зона запланирована на утро, но даже если не остаётесь с ночёвкой — прихватите купальник: вдруг решим воспользоваться хамамом и уличным бассейном-джакузи",
  },
  {
    title: "Сменное бельё и одежда",
    note: "после бассейна и хамама захочется снова в праздничное",
  },
  {
    title: "Полотенце и шлёпанцы",
    note: "можно и свои — надёжнее, чем доверять аренде",
  },
  {
    title: "Телефон с полной зарядкой",
    note: "будет совместное фото всех гостей в финале",
  },
];

const optional = [
  {
    title: "Небольшой подарок",
    note: "без обёрток и суеты — главное подписать открытку",
  },
  {
    title: "Запасной носок / колготки",
    note: "даже не спрашивайте: проверено прошлыми праздниками",
  },
  {
    title: "Средство для снятия макияжа",
    note: "для тех, кто задержится у бассейна до финала",
  },
];

const notNeeded = [
  "Спиртное с собой — всё для стола уже закуплено",
  "Тапочки отеля — на месте выдадут свои",
  "Строгий вечерний наряд: сначала банкет, потом спа",
];

export default function EssentialsPage() {
  return (
    <div className="flex flex-col">
      <ChapterHeading
        numeral="III"
        title="Что взять с собой"
        lead="Вечер в спа-комплексе требует лёгкого чемодана. Вот всё, что действительно понадобится, — остальное уже ждёт на месте."
      />

      <section className="container grid gap-8 pb-16 lg:grid-cols-2 lg:gap-12">
        <div className="card-frame p-8 md:p-10">
          <p className="text-xs uppercase tracking-[0.28em] text-brass">
            Обязательно
          </p>
          <h2 className="mt-4 font-display text-2xl text-foreground md:text-3xl">
            Короткий и точный список
          </h2>
          <ul className="mt-6 space-y-5">
            {must.map((item) => (
              <li key={item.title} className="flex items-start gap-4">
                <span className="mt-1 grid size-5 shrink-0 place-items-center border border-brass/50 bg-brass/10">
                  <Check className="size-3.5 text-brass-bright" />
                </span>
                <span>
                  <span className="block font-display text-lg text-foreground">
                    {item.title}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                    {item.note}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-8">
          <div className="card-frame p-8 md:p-10">
            <p className="text-xs uppercase tracking-[0.28em] text-brass">
              По желанию
            </p>
            <h2 className="mt-4 font-display text-2xl text-foreground md:text-3xl">
              Если помещается в сумку
            </h2>
            <ul className="mt-6 space-y-4">
              {optional.map((item) => (
                <li key={item.title} className="flex items-start gap-4">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brass" />
                  <span>
                    <span className="block text-base text-foreground">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                      {item.note}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-frame border-brass/25 p-8 md:p-10">
            <p className="text-xs uppercase tracking-[0.28em] text-brass">
              Можно не брать
            </p>
            <ul className="mt-6 space-y-3">
              {notNeeded.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                >
                  <span className="mt-2 h-px w-4 shrink-0 bg-brass/60" />
                  <span className="line-through decoration-brass/40">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container pb-16">
        <div className="card-frame flex flex-col items-center gap-4 p-10 text-center">
          <p className="font-display text-2xl text-foreground md:text-3xl">
            Список собран? Загляните в вишлист или ответьте.
          </p>
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
            Дальше две короткие главы: идеи для подарка и анкета гостя — еда,
            напитки, ночёвка и ваши пожелания. Это поможет собрать вечер под
            каждого.
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/wishlist"
              className="border border-brass/40 px-6 py-3 font-display text-sm uppercase tracking-[0.14em] text-brass-bright transition-colors hover:bg-brass/10"
            >
              Открыть вишлист
            </Link>
            <Link
              href="/rsvp"
              className="px-6 py-3 font-display text-sm uppercase tracking-[0.14em] text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              Перейти к анкете
            </Link>
          </div>
        </div>
      </section>

      <ChapterPager currentHref="/essentials" />
    </div>
  );
}
