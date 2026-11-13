export const telegramHandle = "arinalatkova";
export const telegramChatUrl = `https://t.me/${telegramHandle}`;

export const eventDate = "20 декабря";
export const eventTime = "16:00";
export const venueName = "Спа-комплекс «Городок»";
export const venueAddress = "г. Кохма, ул. Ивановская, д. 6";

export const mapsUrl = `https://yandex.ru/maps/?text=${encodeURIComponent(
  "спа-комплекс Городок, Кохма, улица Ивановская, 6"
)}`;

export const rsvpDeepLink = (text: string) =>
  `https://t.me/${telegramHandle}?text=${encodeURIComponent(text)}`;
