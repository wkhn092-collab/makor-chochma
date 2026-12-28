export const SITE = {
  brand: "מכון מקור חכמה",
  brandShort: "מקור חכמה",
  brandEn: "Makor Chochma Institute",
  legalName: "מקור חכמה",
  businessId: "027456003",
  contactName: "הרב יגאל עמרני",
  contactNameEn: "Rabbi Yigal Amarani",
  /** Non-breaking hyphens so the number never wraps mid-digit */
  phoneDisplay: "054\u2011846\u20112387",
  phoneE164: "972548462387",
  email: "y0548462387@gmail.com",
  addressHe: "רח׳ רבי יוסי בן קיסמא 43 (קומת חניה), אלעד",
  addressEn: "43 Rabbi Yossi Ben Kisma St. (parking floor), Elad",
  hoursHe: "14:00 עד 20:00, בתיאום מראש",
  hoursEn: "14:00–20:00 by appointment",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=רבי+יוסי+בן+קיסמא+43+אלעד",
  yearsExperience: 32,
  certifications: [
    { id: "mishmeret", he: "תעודת סופר ממשמרת סת״ם, בראשות הרב קליין בבני ברק", en: "Sofer certificate from Mishmeret Stam, headed by Rabbi Klein in Bnei Brak" },
    { id: "yad-rafael", he: "תעודת סופר ומגיה מוסמך ממכון יד רפאל של הרב מועלם", en: "Certified sofer and magiah certificate from Yad Rafael under Rabbi Moalem" },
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
    blurbHe: "ספרדים ותימנים, בכל הגדלים, מ־36 ס״מ ועד 60 ס״מ, מחומרים איכותיים שישמשו אתכם לעשרות שנים",
    blurbEn: "Sephardic and Yemenite, in every size, from 36 cm to 60 cm, of quality materials that will serve you for decades",
    ctaHe: "לייעוץ על ספר תורה",
    ctaEn: "Consult about a Sefer Torah",
  },
  {
    id: "tefillin",
    he: "תפילין",
    en: "Tefillin",
    blurbHe: "מבחר פרשיות, בתי תפילין ורצועות ברמות שונות. את רמת ההידור נקבע יחד, לפי בקשתכם",
    blurbEn: "A range of parashiyot, batim and straps at different levels. We set the level of hidur together, as you request",
    ctaHe: "לייעוץ על תפילין",
    ctaEn: "Consult about tefillin",
  },
  {
    id: "mezuzot",
    he: "מזוזות",
    en: "Mezuzot",
    blurbHe: "מבחר מזוזות מגודל 12 ומעלה, בהידורים שונים. יחד נבחר את המזוזות המהודרות המתאימות לביתכם",
    blurbEn: "A range of mezuzot, from size 12 and up, in various hidurim. Together we will choose the mehudar mezuzot that suit your home",
    ctaHe: "לייעוץ על מזוזות",
    ctaEn: "Consult about mezuzot",
  },
  {
    id: "megillot",
    he: "מגילות",
    en: "Megillot",
    blurbHe: "מבחר מגילות אסתר: 11, 21 ו־28 שורות, וכן מגילת ״המלך״",
    blurbEn: "A range of Esther megillot: 11, 21 and 28 lines, and the “HaMelech” megillah",
    ctaHe: "לייעוץ על מגילות",
    ctaEn: "Consult about megillot",
  },
  {
    id: "pitum",
    he: "פיטום הקטורת",
    en: "Pitum HaKetoret",
    blurbHe: "פיטום הקטורת על קלף, בתיאום אישי ולפי בקשתכם",
    blurbEn: "Pitum HaKetoret on klaf, by personal arrangement and as you request",
    ctaHe: "לייעוץ על פיטום הקטורת",
    ctaEn: "Consult about Pitum HaKetoret",
  },
  {
    id: "general",
    he: "ייעוץ כללי בסת״ם",
    en: "General consultation",
    blurbHe: "ספר תורה, תפילין, מזוזות, מגילה או פיטום הקטורת: בשיחת הייעוץ נבין יחד מה מתאים לכם.",
    blurbEn: "Sefer Torah, tefillin, mezuzot, megillah or Pitum HaKetoret: on the consultation call we will see together what suits you.",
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
