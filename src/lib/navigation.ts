export type Chapter = {
  numeral: string;
  href: string;
  short: string;
  title: string;
  blurb: string;
};

export const chapters: Chapter[] = [
  {
    numeral: "I",
    href: "/place",
    short: "Локация",
    title: "Место и время",
    blurb: "«Городок» в графстве Кохма — 20 декабря, сбор гостей в 16:30.",
  },
  {
    numeral: "II",
    href: "/dress-code",
    short: "Дресс-код",
    title: "Тематика и образы",
    blurb: "Твид, бархат и изумруд — референсы для джентльменов и леди.",
  },
  {
    numeral: "III",
    href: "/essentials",
    short: "С собой",
    title: "Что взять с собой",
    blurb: "Короткий список: от купальника до хорошего настроения.",
  },
  {
    numeral: "IV",
    href: "/wishlist",
    short: "Вишлист",
    title: "Вишлист",
    blurb: "Идеи для подарка в списке Арины — выбирайте, не гадая.",
  },
  {
    numeral: "V",
    href: "/rsvp",
    short: "Анкета",
    title: "Анкета гостя",
    blurb: "Еда, напитки, ночёвка и пожелания — одним сообщением Арине.",
  },
];

export const navChapters = chapters.filter(
  (chapter) => chapter.href !== "/rsvp"
);

export const rsvpChapter =
  chapters.find((chapter) => chapter.href === "/rsvp") ?? chapters[0];
