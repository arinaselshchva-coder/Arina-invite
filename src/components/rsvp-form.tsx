"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { rsvpDeepLink } from "@/lib/event";
import { cn } from "@/lib/utils";

const attendanceOptions = [
  { value: "yes", label: "Буду" },
  { value: "no", label: "К сожалению, не смогу быть" },
  { value: "unsure", label: "Пока не могу сказать точно" },
];

const foodOptions = ["Мясо", "Рыба", "Вегетарианское", "Всё подряд"];

const alcoholOptions = ["Вино", "Шампанское", "Пиво", "Сидр"];

const allergyOptions = [
  { value: "no", label: "Нет" },
  { value: "yes", label: "Да" },
];

const stayOptions = [
  { value: "stay", label: "Да, останусь" },
  { value: "no-stay", label: "Нет, не останусь" },
  {
    value: "home-spa",
    label: "Уеду ночевать домой, но вернусь утром в спа",
  },
];

function toggle(list: string[], value: string) {
  return list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];
}

export function RsvpForm() {
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState<string>("");
  const [unsureNote, setUnsureNote] = useState("");
  const [food, setFood] = useState<string[]>([]);
  const [allergy, setAllergy] = useState<string>("");
  const [allergyNote, setAllergyNote] = useState("");
  const [softNote, setSoftNote] = useState("");
  const [alcohol, setAlcohol] = useState<string[]>([]);
  const [alcoholNote, setAlcoholNote] = useState("");
  const [stay, setStay] = useState<string>("");
  const [departure, setDeparture] = useState("");
  const [wishes, setWishes] = useState("");
  const [questions, setQuestions] = useState("");

  const message = useMemo(() => {
    const attending = attendanceOptions.find((item) => item.value === attendance);
    const staying = stayOptions.find((item) => item.value === stay);
    const unsureAnswer = attendance === "unsure" ? unsureNote.trim() : "";
    const attendanceLabel = attending
      ? unsureAnswer
        ? `${attending.label} — ${unsureAnswer}`
        : attending.label
      : "…";
    const lines = [
      `Привет, Арина! Это ${name.trim() || "…"}. Ответ на приглашение на 20 декабря:`,
      "",
      `• Присутствие: ${attendanceLabel}`,
    ];
    if (attendance !== "no") {
      const allergyLabel =
        allergy === "no"
          ? "нет"
          : allergy === "yes"
            ? `да — ${allergyNote.trim()}`
            : "не указал(а)";
      const alcoholAnswers = alcoholNote.trim()
        ? [...alcohol, alcoholNote.trim()]
        : alcohol;
      lines.push(
        `• Еда: ${food.length ? food.join(", ") : "не выбрал(а)"}`,
        `• Аллергия: ${allergyLabel}`,
        `• Безалкогольное: ${softNote.trim() || "не указал(а)"}`,
        `• Алкоголь: ${alcoholAnswers.length ? alcoholAnswers.join(", ") : "не выбрал(а)"}`,
        `• Ночёвка: ${staying ? staying.label : "…"}`,
        ...(departure.trim() ? [`• Отъезд: ${departure.trim()}`] : [])
      );
    }
    if (wishes.trim()) lines.push(`• Пожелания: ${wishes.trim()}`);
    if (questions.trim()) lines.push(`• Вопросы: ${questions.trim()}`);
    return lines.join("\n");
  }, [
    alcohol,
    alcoholNote,
    allergy,
    allergyNote,
    attendance,
    departure,
    food,
    name,
    questions,
    softNote,
    stay,
    unsureNote,
    wishes,
  ]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim()) {
      toast.error("Напишите, как вас зовут — Арина должна узнать гостя.");
      return;
    }
    if (!attendance) {
      toast.error("Подскажите, сможете ли прийти.");
      return;
    }
    if (attendance !== "no" && allergy === "yes" && !allergyNote.trim()) {
      toast.error(
        "Вы выбрали «да» — напишите, какие продукты исключить из меню."
      );
      return;
    }
    if (attendance !== "no" && !stay) {
      toast.error("Подскажите, останетесь ли вы с ночёвкой.");
      return;
    }
    window.open(rsvpDeepLink(message), "_blank", "noopener,noreferrer");
    toast.success("Анкета собрана — осталось отправить сообщение Арине.");
  };

  return (
    <form onSubmit={handleSubmit} className="card-frame p-8 md:p-10">
      <fieldset className="flex flex-col gap-3">
        <legend className="text-xs uppercase tracking-[0.28em] text-brass">
          1 · Гость
        </legend>
        <Label htmlFor="guest-name" className="mt-2 text-sm text-foreground">
          Имя и фамилия
        </Label>
        <Input
          id="guest-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Например, Артём Блейн"
          autoComplete="name"
          className="h-11 border-input bg-background/60"
        />
      </fieldset>

      <Separator className="my-8 bg-brass/15" />

      <fieldset className="flex flex-col gap-4">
        <legend className="text-xs uppercase tracking-[0.28em] text-brass">
          2 · Присутствие
        </legend>
        <RadioGroup
          value={attendance}
          onValueChange={setAttendance}
          className="gap-3"
        >
          {attendanceOptions.map((option) => (
            <Label
              key={option.value}
              htmlFor={`attendance-${option.value}`}
              className={cn(
                "flex cursor-pointer items-center gap-3 border border-brass/20 px-4 py-3 text-sm text-foreground/85 transition-colors hover:border-brass/50 hover:bg-brass/5",
                attendance === option.value && "border-brass/60 bg-brass/10"
              )}
            >
              <RadioGroupItem
                id={`attendance-${option.value}`}
                value={option.value}
              />
              {option.label}
            </Label>
          ))}
        </RadioGroup>
        {attendance === "unsure" ? (
          <div className="flex flex-col gap-2">
            <Label
              htmlFor="attendance-unsure-note"
              className="text-sm text-foreground"
            >
              Свой вариант ответа
            </Label>
            <Input
              id="attendance-unsure-note"
              value={unsureNote}
              onChange={(event) => setUnsureNote(event.target.value)}
              placeholder="Дам ответ до 10 декабря"
              autoComplete="off"
              className="h-11 border-input bg-background/60"
            />
          </div>
        ) : null}
      </fieldset>

      {attendance !== "" && attendance !== "no" ? (
        <>
          <Separator className="my-8 bg-brass/15" />

          <fieldset className="flex flex-col gap-4">
            <legend className="text-xs uppercase tracking-[0.28em] text-brass">
              3 · Еда
            </legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {foodOptions.map((option) => (
                <Label
                  key={option}
                  className="flex cursor-pointer items-center gap-3 border border-brass/20 px-4 py-3 text-sm text-foreground/85 transition-colors hover:border-brass/50 hover:bg-brass/5"
                >
                  <Checkbox
                    checked={food.includes(option)}
                    onCheckedChange={() => setFood(toggle(food, option))}
                  />
                  {option}
                </Label>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-8 flex flex-col gap-4">
            <legend className="text-xs uppercase tracking-[0.28em] text-brass">
              4 · Аллергия
            </legend>
            <p className="text-sm text-foreground">
              Есть ли у вас пищевая аллергия или продукты, которые вы не едите?
            </p>
            <RadioGroup
              value={allergy}
              onValueChange={setAllergy}
              className="gap-3"
            >
              {allergyOptions.map((option) => (
                <Label
                  key={option.value}
                  htmlFor={`allergy-${option.value}`}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 border border-brass/20 px-4 py-3 text-sm text-foreground/85 transition-colors hover:border-brass/50 hover:bg-brass/5",
                    allergy === option.value && "border-brass/60 bg-brass/10"
                  )}
                >
                  <RadioGroupItem
                    id={`allergy-${option.value}`}
                    value={option.value}
                  />
                  {option.label}
                </Label>
              ))}
            </RadioGroup>
            {allergy === "yes" ? (
              <div className="flex flex-col gap-2">
                <Label htmlFor="allergy-note" className="text-sm text-foreground">
                  Что исключить из меню
                </Label>
                <Input
                  id="allergy-note"
                  value={allergyNote}
                  onChange={(event) => setAllergyNote(event.target.value)}
                  placeholder="Например, орехи и морепродукты"
                  autoComplete="off"
                  className="h-11 border-input bg-background/60"
                />
              </div>
            ) : null}
          </fieldset>

          <fieldset className="mt-8 flex flex-col gap-4">
            <legend className="text-xs uppercase tracking-[0.28em] text-brass">
              5 · Напитки
            </legend>
            <div className="flex flex-col gap-2">
              <Label htmlFor="soft-drinks" className="text-sm text-foreground">
                Что предпочитаете пить б/а?
              </Label>
              <Input
                id="soft-drinks"
                value={softNote}
                onChange={(event) => setSoftNote(event.target.value)}
                placeholder="Например, лимонад, морс, кофе"
                autoComplete="off"
                className="h-11 border-input bg-background/60"
              />
            </div>
            <div className="flex flex-col gap-3">
              <Label className="text-sm text-foreground">
                Какой будете пить алкоголь?
              </Label>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Прошу выбрать слабоалкогольные напитки — такие как вино,
                шампанское, пиво, сидр — и написать точное количество:
                алкоголь покупается индивидуально на каждого гостя.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {alcoholOptions.map((option) => (
                  <Label
                    key={option}
                    className="flex cursor-pointer items-center gap-3 border border-brass/20 px-4 py-3 text-sm text-foreground/85 transition-colors hover:border-brass/50 hover:bg-brass/5"
                  >
                    <Checkbox
                      checked={alcohol.includes(option)}
                      onCheckedChange={() => setAlcohol(toggle(alcohol, option))}
                    />
                    {option}
                  </Label>
                ))}
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="alcohol-note" className="text-sm text-foreground">
                  Свой вариант и количество
                </Label>
                <Input
                  id="alcohol-note"
                  value={alcoholNote}
                  onChange={(event) => setAlcoholNote(event.target.value)}
                  placeholder="Например, пара бокалов вина и сидр"
                  autoComplete="off"
                  className="h-11 border-input bg-background/60"
                />
              </div>
            </div>
          </fieldset>

          <fieldset className="mt-8 flex flex-col gap-4">
            <legend className="text-xs uppercase tracking-[0.28em] text-brass">
              6 · Ночёвка
            </legend>
            <RadioGroup value={stay} onValueChange={setStay} className="gap-3">
              {stayOptions.map((option) => (
                <Label
                  key={option.value}
                  htmlFor={`stay-${option.value}`}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 border border-brass/20 px-4 py-3 text-sm text-foreground/85 transition-colors hover:border-brass/50 hover:bg-brass/5",
                    stay === option.value && "border-brass/60 bg-brass/10"
                  )}
                >
                  <RadioGroupItem id={`stay-${option.value}`} value={option.value} />
                  {option.label}
                </Label>
              ))}
            </RadioGroup>
            <div className="flex flex-col gap-2">
              <Label
                htmlFor="departure-time"
                className="text-sm text-foreground"
              >
                Во сколько вы планируете уехать с праздника, если не остаетесь
                на ночевку?
              </Label>
              <Input
                id="departure-time"
                value={departure}
                onChange={(event) => setDeparture(event.target.value)}
                placeholder="Например, около 23:00"
                autoComplete="off"
                className="h-11 border-input bg-background/60"
              />
            </div>
          </fieldset>
        </>
      ) : null}

      <Separator className="my-8 bg-brass/15" />

      <fieldset className="flex flex-col gap-5">
        <legend className="text-xs uppercase tracking-[0.28em] text-brass">
          {attendance === "no" ? "3" : "7"} · Пожелания и вопросы
        </legend>
        <div className="flex flex-col gap-2">
          <Label htmlFor="wishes" className="text-sm text-foreground">
            Пожелания к празднику
          </Label>
          <Textarea
            id="wishes"
            value={wishes}
            onChange={(event) => setWishes(event.target.value)}
            placeholder="Музыка, тосты, аллергии — всё, что стоит знать заранее"
            rows={3}
            className="bg-background/60"
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="questions" className="text-sm text-foreground">
            Дополнительные вопросы
          </Label>
          <Textarea
            id="questions"
            value={questions}
            onChange={(event) => setQuestions(event.target.value)}
            placeholder="Трансфер, тайминг, детали дресс-кода…"
            rows={3}
            className="bg-background/60"
          />
        </div>
      </fieldset>

      <Separator className="my-8 bg-brass/15" />

      <div className="rounded-sm border border-brass/20 bg-background/50 p-5">
        <p className="text-xs uppercase tracking-[0.24em] text-brass">
          Предпросмотр сообщения
        </p>
        <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
          {message}
        </p>
      </div>

      <Button
        type="submit"
        size="lg"
        className="mt-8 h-12 w-full font-display text-sm uppercase tracking-[0.14em] sm:w-auto sm:px-10"
      >
        <Send />
        Отправить Арине в Telegram
      </Button>
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
        Кнопка откроет чат с готовым текстом — останется нажать «отправить».
      </p>
    </form>
  );
}
