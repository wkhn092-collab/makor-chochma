export const SITE = {
  brand: "מכון מקור חכמה",
  brandShort: "מקור חכמה",
  brandEn: "Makor Chochma Institute",
  legalName: "מקור חכמה",
  businessId: "9878745",
  contactName: "הרב יגאל עמרני",
  contactNameEn: "Rabbi Yigal Amarani",
  /** Non-breaking hyphens so the number never wraps mid-digit */
  phoneDisplay: "054\u2011846\u20112387",
  phoneE164: "972548462387",
  email: "y0548462387@gmail.com",
  addressHe: "רח׳ רבי יוסי בן קיסמא 43 (קומת חניה), אלעד",
  addressEn: "43 Rabbi Yossi Ben Kisma St. (parking floor), Elad",
  hoursHe: "14:00–20:00 בתיאום מראש",
  hoursEn: "14:00–20:00 by appointment",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=רבי+יוסי+בן+קיסמא+43+אלעד",
  yearsExperience: 32,
  certifications: [
    { id: "mishmeret", he: "תעודת סופר · מכון משמרת סת״ם (הרב קליין, בני ברק)", en: "Sofer certificate · Mishmeret Stam (Rabbi Klein, Bnei Brak)" },
    { id: "yad-rafael", he: "סופר ומגיה מוסמך · מכון יד רפאל (הרב מועלם)", en: "Certified sofer & magiah · Yad Rafael (Rabbi Moalem)" },
  ],
} as const;

export type InterestId =
  | "tefillin"
  | "mezuzot"
  | "megillot"
  | "sefer-torah"
  | "pitum"
  | "general";

export const INTERESTS: {
  id: InterestId;
  he: string;
  en: string;
  blurbHe: string;
  blurbEn: string;
  ctaHe: string;
  ctaEn: string;
}[] = [
  {
    id: "sefer-torah",
    he: "ספר תורה",
    en: "Sefer Torah",
    blurbHe: "ספרדים ותימנים, מגודל 36 ס״מ עד 60 ס״מ",
    blurbEn: "Sephardic and Yemenite, from 36 cm to 60 cm",
    ctaHe: "לשיחה על ספר תורה",
    ctaEn: "Talk about Sefer Torah",
  },
  {
    id: "tefillin",
    he: "תפילין",
    en: "Tefillin",
    blurbHe: "מבחר פרשיות, בתי תפילין ורצועות, ברמות שונות. רמת ההידור נקבעת בשיחה עם הסופר, לפי בקשת הלקוח",
    blurbEn: "A range of parashiyot, batim and straps at different levels. The hidur level is set in conversation with the sofer, per the client’s request",
    ctaHe: "לשיחה על תפילין",
    ctaEn: "Talk about tefillin",
  },
  {
    id: "mezuzot",
    he: "מזוזות",
    en: "Mezuzot",
    blurbHe: "מבחר מזוזות, מגודל 12 ומעלה, במבחר הידורים שונים",
    blurbEn: "A range of mezuzot, from size 12 and up, in a variety of hidurim",
    ctaHe: "לשיחה על מזוזות",
    ctaEn: "Talk about mezuzot",
  },
  {
    id: "megillot",
    he: "מגילות",
    en: "Megillot",
    blurbHe: "מבחר מגילות: 11, 21 ו־28 שורות, ומגילת ״המלך״",
    blurbEn: "A range of megillot: 11, 21 and 28 lines, and the “HaMelech” megillah",
    ctaHe: "לשיחה על מגילות",
    ctaEn: "Talk about megillot",
  },
  {
    id: "pitum",
    he: "פיטום הקטורת",
    en: "Pitum HaKetoret",
    blurbHe: "פיטום הקטורת בתיאום על פי בקשת הלקוח",
    blurbEn: "Pitum HaKetoret by arrangement, per the client’s request",
    ctaHe: "לשיחה על פיטום",
    ctaEn: "Talk about Pitum",
  },
  {
    id: "general",
    he: "לא בטוחים מה צריך",
    en: "Not sure yet",
    blurbHe: "נתחיל משיחה שקטה: ספר תורה, תפילין, מזוזות, מגילה או פיטום הקטורת, ונבהיר יחד.",
    blurbEn: "We begin with a quiet call: Sefer Torah, tefillin, mezuzot, megillah or Pitum HaKetoret, and clarify together.",
    ctaHe: "לשיחת ייעוץ",
    ctaEn: "Consultation call",
  },
];

/**
 * Soft cross-sell pairs for lead CRO (optional secondary interest).
 * `general` has no pair — no push.
 */
/** Soft cross-sell disabled — kept empty by request. */
export const INTEREST_PAIRS: Partial<Record<InterestId, InterestId>> = {};

export function getSecondaryPair(
  interest: InterestId | null | undefined,
): InterestId | null {
  if (!interest) return null;
  return INTEREST_PAIRS[interest] ?? null;
}

export function interestLabel(
  id: InterestId | null | undefined,
  locale: "he" | "en",
): string | null {
  if (!id) return null;
  const row = INTERESTS.find((i) => i.id === id);
  if (!row) return null;
  return locale === "he" ? row.he : row.en;
}

export const PROMO = {
  enabled: false,
  titleHe: "",
  titleEn: "",
  bodyHe: "",
  bodyEn: "",
  endsAt: null as string | null,
} as const;
