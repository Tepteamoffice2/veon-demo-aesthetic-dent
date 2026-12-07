// All facts on the page come from veon/client.json (ids in comments) and content/reviews.md (verbatim).
import type { ImageMetadata } from "astro";

import caseWhitening from "../assets/photos/img_6921.jpg";
import caseTransformation from "../assets/photos/photo_2025-01-25_23-42-28.jpg";
import caseCrowns from "../assets/photos/photo_2025-01-20_23-27-02-3.jpg";
import caseRehab from "../assets/photos/perevtilennya-posmishky-2.jpg";
import caseVeneers from "../assets/photos/korobkov-sergij-05.jpg";
import caseMale from "../assets/photos/stefurak-yurij-04.jpg";
import caseKids from "../assets/photos/img_6902-1.jpg";
import drEvgenia from "../assets/photos/sa707991-scaled-e1736942809414-1.jpg";
import drAli from "../assets/photos/e1736943506668.jpg";
import drTeremko from "../assets/photos/sa708592-scaled-e1736943920847-1213x1536-1-e1737463960541.jpg";
import drKryvenko from "../assets/photos/sa707583-scaled-e1736943697331-1301x1536-1.jpg";
import drTrubnikova from "../assets/photos/sa708517-scaled-e1736943610918-1163x1536-1.jpg";
import drPurkha from "../assets/photos/sa708074-scaled-e1736943186940-1167x1536-1.jpg";
import scan from "../assets/photos/img_8077.jpg";
import reception from "../assets/photos/heroes-photo-1.jpg";

export const NOTE_FUTURE = "Розділ у розробці";

// company.contacts, C-010
export const clinic = {
  name: "Aesthetic & Implant Dentistry",
  since: 2015, // C-002
  phones: [
    { label: "+38 097 838 48 85", href: "tel:+380978384885" },
    { label: "+38 050 031 17 95", href: "tel:+380500311795" },
  ],
  email: { label: "dralidentalcenter@gmail.com", href: "mailto:dralidentalcenter@gmail.com" },
  address: "Південний бульвар, 24Б, Івано-Франківськ",
  addressShort: "Південний бульвар, 24Б",
  mapHref: "https://maps.google.com/?q=" + encodeURIComponent("Південний бульвар, 24Б, Івано-Франківськ"),
  hours: "Пн–Сб 09:00–19:00, Нд вихідний",
  hoursRows: [
    { days: "Пн–Сб", time: "09:00–19:00" },
    { days: "Нд", time: "вихідний" },
  ],
  instagram: "https://www.instagram.com/aesthetic.dentistry.if/",
  facebook: "https://www.facebook.com/drali.dentalcenter",
} as const;

export const nav = [
  { href: "#directions", label: "Напрями" },
  { href: "#cases", label: "Результати" },
  { href: "#comfort", label: "Без страху" },
  { href: "#team", label: "Лікарі" },
  { href: "#prices", label: "Ціни" },
  { href: "#contacts", label: "Контакти" },
] as const;

export interface Photo { src: ImageMetadata; alt: string; position?: string }

// C-005, design/concept.md §8.10
export const heroCases: Photo[] = [
  { src: caseWhitening, alt: "Пацієнтка після професійного відбілювання зубів", position: "50% 40%" },
  { src: caseTransformation, alt: "Пацієнтка після комплексної трансформації усмішки", position: "52% 40%" },
  { src: caseCrowns, alt: "Пацієнтка після відновлення усмішки керамічними коронками", position: "50% 38%" },
];
export const heroCaseTitles = [
  "Професійне відбілювання зубів",
  "Комплексна трансформація усмішки",
  "Відновлення усмішки керамічними коронками",
];

export const galleryCases: (Photo & { title: string })[] = [
  { src: caseRehab, title: "Складна реабілітація двох щелеп з відновленням естетики", alt: "Пацієнтка після складної реабілітації двох щелеп", position: "52% 36%" },
  { src: caseVeneers, title: "Перевтілення усмішки з керамічними вінірами", alt: "Пацієнт після перевтілення усмішки з керамічними вінірами", position: "54% 0%" },
  { src: caseMale, title: "Комплексна робота над естетикою чоловічої усмішки", alt: "Пацієнт після комплексної роботи над естетикою усмішки", position: "50% 15%" },
  { src: caseKids, title: "Лікування карієсу молочних зубів", alt: "Дитина після лікування карієсу молочних зубів", position: "45% 0%" },
];

// C-003 (six directions), facts per row: C-004, C-012, C-015, C-017, C-006
export const directions = [
  { name: "Естетична стоматологія", fact: "Вініри, реставрації, відбілювання.", to: "#cases", toLabel: "Дивитися результати" },
  { name: "Хірургія та імплантологія", fact: "Хірург-ортопед Алі Муштак Аль-Буднаін, лікування за індивідуальним планом.", to: "#cases", toLabel: "Дивитися результати" },
  { name: "Стоматологічне лікування", fact: "Терапія та ендодонтія з цифровою діагностикою і мікроскопами.", to: "#prices", toLabel: "Орієнтири цін" },
  { name: "Дитяча стоматологія", fact: "Два дитячі стоматологи: Марія Теремко і Юлія Трубнікова.", to: "#comfort", toLabel: "Як лікуємо без страху" },
  { name: "Медикаментозний сон", fact: "Для дорослих і дітей, з анестезіологом у команді.", to: "#comfort", toLabel: "Як лікуємо без страху" },
  { name: "Вирівнювання зубів", fact: "Елайнери; ортодонти Марія Теремко і Тетяна Пурха.", to: "#prices", toLabel: "Орієнтири цін" },
] as const;

// C-015
export const founders = [
  { name: "Євгенія Аль-Буднаін", role: "Засновниця клініки, ортопед", photo: { src: drEvgenia, alt: "Євгенія Аль-Буднаін, засновниця клініки, ортопед", position: "50% 12%" } },
  { name: "Алі Муштак Аль-Буднаін", role: "Хірург, ортопед", photo: { src: drAli, alt: "Алі Муштак Аль-Буднаін, хірург, ортопед", position: "50% 8%" } },
];
export const doctors = [
  { name: "Марія Теремко", role: "Дитячий стоматолог, ортодонт", photo: { src: drTeremko, alt: "Марія Теремко, дитячий стоматолог, ортодонт", position: "50% 10%" } },
  { name: "Іван Кривенко", role: "Анестезіолог", photo: { src: drKryvenko, alt: "Іван Кривенко, анестезіолог", position: "50% 10%" } },
  { name: "Юлія Трубнікова", role: "Дитячий стоматолог", photo: { src: drTrubnikova, alt: "Юлія Трубнікова, дитячий стоматолог", position: "50% 10%" } },
  { name: "Тетяна Пурха", role: "Пародонтолог, ортодонт", photo: { src: drPurkha, alt: "Тетяна Пурха, пародонтолог, ортодонт", position: "50% 10%" } },
];

// content/reviews.md — verbatim (shortened only with an ellipsis, as in the source)
export const reviews = {
  stashkevych: { author: "Наталія Сташкевич", text: "Стоматолог Євгенія – супер професіонал! Я довго була в пошуках свого лікаря на новому місці, і ось відвідавши декілька клінік, я нарешті його знайшла. Євгенія допомогла мені побороти блювотний рефлекс і безболісно полікувала мої зуби. А естетика її реставрацій – це 10 з 10, як витвір мистецтва." },
  chernova: { author: "Олена Чернова", text: "Велика вдячність клініці за професійне лікування моєї донечки (3 роки 11 місяців) під медикаментозним сном. Лікарі були дуже уважні та терплячі, спершу спробували знайти підхід без седації… Все пройшло успішно, лікування було професійним, і навіть проблемний зуб вдалося врятувати." },
  riabchuk: { author: "Людмила Рябчук", text: "Недавно у мене було видалення, проводив цю процедуру хірург Алі і я залишилася в захваті від його професіоналізму! Все пройшло швидко і безболісно, хоча спочатку хвилювалася через складність операції." },
  grushka: { author: "Evgenia Grushka", text: "Робила професійну гігієну зубів та лікування карієсу. Лікар був уважний і детально пояснив кожен етап процедури. … Окремо хочу відзначити приємну атмосферу у клініці – усе чисто, сучасно, а персонал дуже доброзичливий." },
  liush: { author: "Дмитро Ліуш", text: "Видаляв тут всі вісімки “зуби мудрості”. Перший раз… під медикаментозним сном… Вдруге… під місцевою анестезією… доктор Алі видалив їх за 30 хв. В обох випадках все пройшло прекрасно, без жодних ускладнень." },
} as const;

// C-006 — prices in UAH from /pricing/
export const prices = [
  { amount: "3 068", name: "Професійна гігієна, I ступінь" },
  { amount: "9 054", name: "Відбілювання Fläsh, клінічне" },
  { amount: "176 050", name: "Елайнери, стандартний пакет" },
] as const;

export const photos = { scan, reception };

export const futurePages = [
  "Естетична стоматологія",
  "Хірургія та імплантологія",
  "Стоматологічне лікування",
  "Дитяча стоматологія",
  "Медикаментозний сон",
  "Вирівнювання зубів",
  "Кейси",
  "Лікарі",
  "Ціни",
  "Про нас",
] as const;
