/**
 * Video testimonials — Cloudinary MP4 (remote) until YouTube IDs arrive.
 * Replace `youtubeId` when ready; UI prefers YouTube embed when set.
 *
 * Order is shared mobile+desktop (RTL: first item = right / top).
 */
export type TestimonialTopic = "tefillin" | "sefer-torah" | "peer" | "service";

export type TestimonialVideo = {
  id: string;
  /** Cloudinary https URL — used until youtubeId is real */
  src: string;
  /** Set real YouTube id to switch the player to iframe embed */
  youtubeId?: string;
  duration: string;
  nameHe: string;
  nameEn: string;
  quoteHe: string;
  quoteEn: string;
  topic: TestimonialTopic;
  orientation: "portrait" | "landscape";
  featured?: boolean;
};

export const TOPIC_LABEL: Record<
  TestimonialTopic,
  { he: string; en: string }
> = {
  tefillin: { he: "תפילין", en: "Tefillin" },
  "sefer-torah": { he: "ספר תורה", en: "Sefer Torah" },
  peer: { he: "המלצת סופר", en: "Sofer endorsement" },
  service: { he: "שירות ובדיקה", en: "Service & checking" },
};

/** Featured — Sharabi family (right/top) then Ariel (left/below). */
export const FEATURED_TESTIMONIALS: TestimonialVideo[] = [
  {
    id: "sharabi",
    // Couple on the sofa
    src: "https://res.cloudinary.com/ab7zmaca/video/upload/v1793021780/WhatsApp_Video_2026-10-25_at_20.49.49.mp4",
    youtubeId: "PENDING_SHARABI",
    duration: "0:43",
    nameHe: "משפחת שרעבי",
    nameEn: "The Sharabi family",
    quoteHe:
      "כתבנו ספר תורה לעילוי נשמת בננו החייל. הרב יגאל נתן לנו יחס משפחתי, מרגש ומקצועי לכל אורך הדרך.",
    quoteEn:
      "We commissioned a Sefer Torah for the elevation of our soldier son’s soul. Rabbi Yigal gave us family-like, moving, professional care throughout.",
    topic: "sefer-torah",
    orientation: "landscape",
    featured: true,
  },
  {
    id: "ariel-harar",
    // Bearded man by the bookshelf
    src: "https://res.cloudinary.com/ab7zmaca/video/upload/v1793021783/WhatsApp_Video_2026-10-25_at_20.49.30.mp4",
    youtubeId: "PENDING_ARIEL_HARAR",
    duration: "1:25",
    nameHe: "אריאל חרר (סופר ומגיה סת״ם)",
    nameEn: "Ariel Harar (sofer & magiah)",
    quoteHe:
      "השוק מלא בתקלות, אבל הרב יגאל הוא מהסופרים המיוחדים ויראי השמים. כתיבה הלכתית, מסודרת ונקייה.",
    quoteEn:
      "The market is full of faults, but Rabbi Yigal is among the exceptional, G-d-fearing sofrim. Halachic, orderly, clean writing.",
    topic: "peer",
    orientation: "landscape",
    featured: true,
  },
];

/**
 * Carousel — same visual order as desktop (RTL: first = right).
 * Visual L→R: Yaakov → Aviv → Lior → Jeremy → Tziona
 */
export const MORE_TESTIMONIALS: TestimonialVideo[] = [
  {
    id: "karo",
    // Elderly couple beside the open Sefer Torah
    src: "https://res.cloudinary.com/ab7zmaca/video/upload/v1798189994/WhatsApp_Video_2026-12-25_at_07.33.27.mp4",
    youtubeId: "PENDING_KARO",
    duration: "2:11",
    nameHe: "אהרן ושושנה קארו",
    nameEn: "Aharon and Shoshana Karo",
    quoteHe:
      "ספר התורה שכתב לנו הרב יגאל עמרני מעולה ויפה מאוד. כתבנו בו את שמות ההורים, ואנחנו מרוצים מאוד.",
    quoteEn:
      "The Sefer Torah Rabbi Yigal Amarani wrote for us is excellent and very beautiful. Our parents’ names are written in it, and we are very satisfied.",
    topic: "sefer-torah",
    orientation: "portrait",
  },
  {
    id: "tziona-iraqi",
    src: "https://res.cloudinary.com/ab7zmaca/video/upload/v1793021789/WhatsApp_Video_2026-10-25_at_20.49.29.mp4",
    youtubeId: "PENDING_TZIONA_IRAQI",
    duration: "0:48",
    nameHe: "ציונה עיראקי",
    nameEn: "Tziona Iraqi",
    quoteHe:
      "אחרי חוויה כואבת וספר שיצא פסול אצל סופר אחר, הגעתי לרב יגאל. קיבלנו יחס חם, כתיבה מדהימה ואדם משכמו ומעלה.",
    quoteEn:
      "After a painful experience and a sefer that was found pasul elsewhere, we came to Rabbi Yigal. Warm care, remarkable writing, an outstanding person.",
    topic: "sefer-torah",
    orientation: "portrait",
  },
  {
    id: "jeremy",
    // Black hat, client from the USA
    src: "https://res.cloudinary.com/ab7zmaca/video/upload/v1793021790/WhatsApp_Video_2026-10-25_at_20.51.28.mp4",
    youtubeId: "PENDING_JEREMY",
    duration: "1:11",
    nameHe: "ג׳רמי",
    nameEn: "Jeremy",
    quoteHe:
      "יחס חברי, עניו וסבלני. עבודה מכל הלב עם חיוך שמאיר פנים לכל אחד.",
    quoteEn:
      "Friendly, humble, patient care. Wholehearted work with a smile that lights up every face.",
    topic: "service",
    orientation: "portrait",
  },
  {
    id: "lior",
    // Blue shirt
    src: "https://res.cloudinary.com/ab7zmaca/video/upload/v1793021783/WhatsApp_Video_2026-10-25_at_20.51.13.mp4",
    youtubeId: "PENDING_LIOR",
    duration: "1:17",
    nameHe: "ליאור",
    nameEn: "Lior",
    quoteHe:
      "הבאתי תפילין לבדיקה. שירות מקצועי, נגיש וזמין מיד גם בשעה שמונה בערב אחרי העבודה.",
    quoteEn:
      "I brought tefillin for checking. Professional, accessible, available even at 8pm after work.",
    topic: "tefillin",
    orientation: "portrait",
  },
  {
    id: "aviv",
    // Glasses, white shirt
    src: "https://res.cloudinary.com/ab7zmaca/video/upload/v1793021591/WhatsApp_Video_2026-10-25_at_20.50.30.mp4",
    youtubeId: "PENDING_AVIV",
    duration: "2:44",
    nameHe: "אביב",
    nameEn: "Aviv",
    quoteHe:
      "קניתי תפילין רש״י ור״ת. שירות יעיל, מהיר וזמינות מדהימה מכל הלב, גם בשעות מאוחרות.",
    quoteEn:
      "I bought Rashi and Rabbeinu Tam tefillin. Efficient, fast service and heartfelt availability, even late hours.",
    topic: "tefillin",
    orientation: "portrait",
  },
  {
    id: "yaakov",
    // White beard
    src: "https://res.cloudinary.com/ab7zmaca/video/upload/v1793021787/WhatsApp_Video_2026-10-25_at_20.49.31.mp4",
    youtubeId: "PENDING_YAAKOV",
    duration: "2:20",
    nameHe: "יעקב",
    nameEn: "Yaakov",
    quoteHe:
      "ספר התורה שקנינו לפני 11 וחצי שנים נשאר מושלם. לא נמצאה בו אפילו שגיאה אחת מאז.",
    quoteEn:
      "The Sefer Torah we bought 11.5 years ago is still perfect. Not a single error found since.",
    topic: "sefer-torah",
    orientation: "portrait",
  },
];

/** @deprecated use MORE_TESTIMONIALS */
export const CAROUSEL_TESTIMONIALS = MORE_TESTIMONIALS;

export const ALL_TESTIMONIALS: TestimonialVideo[] = [
  ...FEATURED_TESTIMONIALS,
  ...MORE_TESTIMONIALS,
];
