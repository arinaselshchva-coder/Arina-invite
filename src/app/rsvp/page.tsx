import type { Metadata } from "next";
import { Heart, Send } from "lucide-react";

import { ChapterHeading } from "@/components/chapter-heading";
import { ChapterPager } from "@/components/chapter-pager";
import { RsvpForm } from "@/components/rsvp-form";
import { eventDate, eventTime, telegramChatUrl } from "@/lib/event";

export const metadata: Metadata = {
  title: "Глава V · Анкета гостя",
  description: `Ответ на приглашение: присутствие, еда, напитки, ночёвка и пожелания. ${eventDate}, сбор в ${eventTime}.`,
};

export default function RsvpPage() {
  return (
    <div className="flex flex-col">
      <ChapterHeading
        numeral="V"
        title="Анкета гостя"
        lead="Последняя глава — самая короткая. Несколько вопросов, и Арина соберёт стол, напитки и спа-расписание под каждого гостя."
      />

      <section className="container grid gap-10 pb-16 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
        <RsvpForm />

        <aside className="flex flex-col gap-8">
          <div className="card-frame p-8">
            <p className="text-xs uppercase tracking-[0.28em] text-brass">
              Как это работает
            </p>
            <ol className="mt-6 space-y-5 text-sm leading-relaxed text-muted-foreground">
              <li className="flex gap-4">
                <span className="font-display text-lg text-brass-bright">1</span>
                Заполните ответы — предпросмотр сообщения обновится сразу.
              </li>
              <li className="flex gap-4">
                <span className="font-display text-lg text-brass-bright">2</span>
                Нажмите кнопку — откроется чат с Ариной в Telegram.
              </li>
              <li className="flex gap-4">
                <span className="font-display text-lg text-brass-bright">3</span>
                Отправьте готовое сообщение — на этом анкета закрыта.
              </li>
            </ol>
          </div>

          <div className="card-frame p-8">
            <p className="text-xs uppercase tracking-[0.28em] text-brass">
              Дедлайн
            </p>
            <p className="mt-4 font-display text-2xl text-foreground">
              До 15 декабря
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              К этой дате нужно сдать состав стола в «Городок». Если планы
              поменяются после анкеты — просто напишите.
            </p>
            <a
              href={telegramChatUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 border border-brass/40 px-4 py-2 text-sm text-brass-bright transition-colors hover:bg-brass/10"
            >
              <Send className="size-4" />
              Открыть чат: @arinalatkova
            </a>
          </div>

          <div className="card-frame p-8">
            <p className="text-xs uppercase tracking-[0.28em] text-brass">
              Напоминание
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {eventDate}, сбор гостей к {eventTime}. Список вещей — в{" "}
              <a
                href="/wishlist"
                className="text-brass-bright underline-offset-4 hover:underline"
              >
                главе IV
              </a>
              .
            </p>
          </div>
        </aside>
      </section>

      <section className="container pb-16">
        <div className="card-frame mx-auto flex max-w-2xl flex-col gap-5 p-8 md:p-10">
          <p className="flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-brass">
            <Heart className="size-4 text-brass-bright" />
            Пара слов от Арины
          </p>
          <p className="font-display text-xl leading-relaxed text-foreground md:text-2xl">
            Спасибо, что уделили время анкете и сайту в целом. С чётким
            видением, каким будет вечер, для Вас и ответами на самые важные
            вопросы для меня, праздник пройдёт замечательно, и каждому будет
            комфортно!
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Этот юбилей — вечер для самых близких, поэтому жду вас 20 декабря:
            стиль и настрой с вас, а об остальном позабочусь я. Если что-то
            забыли написать — просто отправьте сообщение с вопросом или
            уточнением в общий чат или мне в личные сообщения.
          </p>
          <p className="font-display text-lg text-brass-bright">
            До встречи! С любовью, ваша Арина
          </p>
        </div>
      </section>

      <ChapterPager currentHref="/rsvp" />
    </div>
  );
}
