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
  hoursHe: "13:30–20:30 בתיאום מראש",
  hoursEn: "13:30–20:30 by appointment",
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
    id: "tefillin",
    he: "תפילין",
    en: "Tefillin",
    blurbHe: "פרשיות בכתיבת יד על קלף, רש״י או ר״ת. רמת ההידור נקבעת בשיחה עם הסופר.",
    blurbEn: "Handwritten parashiyot on klaf, Rashi or R\"T. Hidur is set in conversation with the sofer.",
    ctaHe: "לשיחה על תפילין",
    ctaEn: "Talk about tefillin",
  },
  {
    id: "mezuzot",
    he: "מזוזות",
    en: "Mezuzot",
    blurbHe: "קלף שנכתב ונבדק בידי סופר ומגיה מוסמך, לבית, למשרד ולשמחות.",
    blurbEn: "Klaf written and checked by a certified sofer and magiah, for home, office, and celebrations.",
    ctaHe: "לשיחה על מזוזות",
    ctaEn: "Talk about mezuzot",
  },
  {
    id: "megillot",
    he: "מגילות",
    en: "Megillot",
    blurbHe: "מגילת אסתר בכתיבת יד על קלף, לפי מה שסוגרים יחד בשיחה.",
    blurbEn: "A Megillat Esther handwritten on klaf, according to what you settle together on the call.",
    ctaHe: "לשיחה על מגילות",
    ctaEn: "Talk about megillot",
  },
  {
    id: "sefer-torah",
    he: "ספר תורה",
    en: "Sefer Torah",
    blurbHe: "ספרדים ותימנים, בגדלים 42, 50 ו־56 ס״מ. קלף ודיו מהודרים עם תעודת כשרות, מוכן בזמן שנקבע.",
    blurbEn: "Sephardic and Yemenite, in 42, 50 and 56 cm. Mehudar klaf and ink with a kashrut certificate, ready on the agreed date.",
    ctaHe: "לשיחה על ספר תורה",
    ctaEn: "Talk about Sefer Torah",
  },
  {
    id: "pitum",
    he: "פיטום הקטורת",
    en: "Pitum HaKetoret",
    blurbHe: "פיטום הקטורת בתיאום, כולל אופן המסירה אחרי שהפרטים נסגרים בשיחה.",
    blurbEn: "Pitum HaKetoret by arrangement, including how it is delivered after details are set on the call.",
    ctaHe: "לשיחה על פיטום",
    ctaEn: "Talk about Pitum",
  },
  {
    id: "general",
    he: "לא בטוחים מה צריך",
    en: "Not sure yet",
    blurbHe: "נתחיל משיחה שקטה: תפילין, מזוזות, מגילה, ספר תורה או פיטום, ונבהיר יחד.",
    blurbEn: "We begin with a quiet call: tefillin, mezuzot, megillah, Sefer Torah or Pitum, and clarify together.",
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
