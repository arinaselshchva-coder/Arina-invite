export const telegramHandle = "arinalatkova";
export const telegramChatUrl = `https://t.me/${telegramHandle}`;

export const eventDate = "20 декабря";
export const eventTime = "16:30";
export const venueName = "Отель «Городок» в графстве Кохма";
export const venueAddress = "Ивановская область, г. Кохма, ул. Ивановская, д. 6";

export const mapsUrl = `https://yandex.ru/maps/?text=${encodeURIComponent(
  "отель Городок, Кохма, улица Ивановская, 6"
)}`;

export const rsvpDeepLink = (text: string) =>
  `https://t.me/${telegramHandle}?text=${encodeURIComponent(text)}`;
