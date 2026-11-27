import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";

import { ChapterHeading } from "@/components/chapter-heading";
import { ChapterPager } from "@/components/chapter-pager";

export const metadata: Metadata = {
  title: "Глава III · Что взять с собой",
  description:
    "Два коротких списка вещей: основной — для всех гостей, дополнительный — для тех, кто остаётся с ночёвкой.",
};

type ChecklistItem = { title: string; note: string };

const dayItems: ChecklistItem[] = [
  {
    title: "Купальник",
    note: "спа-зона запланирована на утро, но купальник стоит взять на случай, если мы решим воспользоваться хамамом и уличным бассейном-джакузи",
  },
  {
    title: "Полотенце и шлёпанцы",
    note: "на тот же случай",
  },
  {
    title: "Комфортная сменная обувь",
    note: "для леди: если вы будете на каблуках",
  },
  {
    title: "Косметика",
    note: "для леди: возьмите пару самых необходимых продуктов, чтобы можно было подкраситься для общей финальной фотографии с тортом в конце вечера",
  },
  {
    title: "Фотоаппарат",
    note: "если у вас есть обычный или плёночный фотоаппарат, будет супер, если мы сможем сделать побольше памятных кадров",
  },
  {
    title: "Зарядка для телефона",
    note: "мастхэв!",
  },
  {
    title: "Хорошее настроение",
    note: "помним, что это наше главное оружие",
  },
];

const overnightItems: ChecklistItem[] = [
  {
    title: "Сменное бельё и одежда для сна",
    note: "позаботьтесь о своём комфорте",
  },
  {
    title: "Средства личной гигиены",
    note: "зубная щётка, мицелярка и ватные диски, умывалка для лица, уходовые крема и другие, необходимые вам баночки, чтобы чувствовать себя, как дома",
  },
  {
    title: "Сменная одежда",
    note: "чтобы не уезжать домой в вечернем наряде",
  },
];

function Checklist({
  items,
  className,
}: {
  items: ChecklistItem[];
  className: string;
}) {
  return (
    <ul className={className}>
      {items.map((item) => (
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
  );
}

export default function EssentialsPage() {
  return (
    <div className="flex flex-col">
      <ChapterHeading
        numeral="III"
        title="Что взять с собой"
        lead="Соберите вещи по двум коротким спискам: основной — для всех гостей, дополнительный — для тех, кто останется с ночёвкой."
      />

      <section className="container flex flex-col gap-8 pb-16">
        <div className="card-frame p-8 md:p-10">
          <p className="text-xs uppercase tracking-[0.28em] text-brass">
            Основной список
          </p>
          <h2 className="mt-4 font-display text-2xl text-foreground md:text-3xl">
            Для тех, кто не остаётся с ночёвкой
          </h2>
          <Checklist
            items={dayItems}
            className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2"
          />
        </div>

        <div className="card-frame border-brass/25 p-8 md:p-10">
          <p className="text-xs uppercase tracking-[0.28em] text-brass">
            Дополнительный список
          </p>
          <h2 className="mt-4 font-display text-2xl text-foreground md:text-3xl">
            Для тех, кто остаётся с ночёвкой
          </h2>
          <Checklist items={overnightItems} className="mt-6 space-y-5" />
        </div>
      </section>

      <section className="container pb-16">
        <div className="card-frame flex flex-col items-center gap-4 p-10 text-center">
          <p className="font-display text-2xl text-foreground md:text-3xl">
            Список собран? Загляните в вишлист и не забудьте заполнить анкету.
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
