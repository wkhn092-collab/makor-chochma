/**
 * Client photography — הרב יגאל עמרני / מכון מקור חכמה.
 * Entries with `real: true` must NOT show the «הדמיה» badge.
 */
export const SITE_IMAGES = {
  hero: {
    src: "/images/sofer/hero-torah-mobile.jpg",
    altHe: "ספר תורה פתוח בהיכל, הרב יגאל עמרני מצביע ביד על הכתב",
    altEn: "An open Sefer Torah in the ark, Rabbi Yigal Amarani pointing with a yad",
    real: true,
  },
  /** Desktop-only landscape of the same scene (mobile keeps `hero`) */
  heroDesktop: {
    src: "/images/sofer/hero-torah-desktop.jpg",
    altHe: "ספר תורה פתוח בהיכל, הרב יגאל עמרני מצביע ביד על הכתב",
    altEn: "An open Sefer Torah in the ark, Rabbi Yigal Amarani pointing with a yad",
    real: true,
  },
  portfolio: [
    {
      id: "tefillin",
      src: "/images/product-tefillin-silver-v1.png",
      altHe: "תפילין רש״י עם לוחיות כסף, צילום מוצר להמחשה",
      altEn: "Rashi tefillin with silver plaques, product photo",
      real: false,
    },
    {
      id: "mezuzot",
      /** Client photo (26.12.2026) — real handwritten mezuzah klaf */
      src: "/images/mezuzah-klaf.jpg",
      altHe: "קלף מזוזה בכתיבת יד, מעבודות הרב יגאל עמרני",
      altEn: "A handwritten mezuzah klaf by Rabbi Yigal Amarani",
      real: true,
    },
    {
      id: "megillot",
      /** Client photos (26.12.2026) — case and open klaf, shown whole side by side */
      src: "/images/megillah-case.jpg",
      pairSrc: "/images/megillah-klaf.jpg",
      altHe: "תיק עץ למגילת אסתר, מעבודות הרב יגאל עמרני",
      altEn: "A wooden case for Megillat Esther, by Rabbi Yigal Amarani",
      pairAltHe: "קלף פתוח של מגילת אסתר בכתיבת יד, מעבודות הרב יגאל עמרני",
      pairAltEn: "An open handwritten Megillat Esther klaf by Rabbi Yigal Amarani",
      real: true,
    },
    {
      id: "sifrei-torah",
      /** Client photos (25.12.2026) — two whole tikim side by side fill the 4:3 card */
      src: "/images/torah/tik-rachel-imenu.jpg",
      pairSrc: "/images/torah/tik-rose-gold.jpg",
      pairFocus: "50% 22%",
      altHe: "ספר תורה בתיק כסף וזהב עם תבליט קבר רחל והכיתוב רחל אמנו, מעבודות הרב יגאל עמרני",
      altEn: "A Sefer Torah in a silver-and-gold tik inscribed “Rachel Imenu”, by Rabbi Yigal Amarani",
      real: true,
    },
  ],
  /** Client photo (26.12.2026) — real handwritten Pitum HaKetoret klaf */
  ketoret: {
    src: "/images/pitum-haketoret.jpg",
    altHe: "קלף פיטום הקטורת בכתיבת יד, מעבודות הרב יגאל עמרני",
    altEn: "A handwritten Pitum HaKetoret klaf by Rabbi Yigal Amarani",
    real: true,
  },
  /** About / lead — clear face portrait (not the gift-table crop) */
  about: {
    src: "/images/sofer/sofer-17.jpg",
    altHe: "הרב יגאל עמרני, סופר סת״ם במכון מקור חכמה, אלעד",
    altEn: "Rabbi Yigal Amarani, sofer stam at Makor Chochma, Elad",
    real: true,
  },
  faqSide: {
    src: "/images/sofer/sofer-16.jpg",
    altHe: "הגהה על הקלף, יד הסופר על האותיות",
    altEn: "Proofing on the parchment, the sofer’s hand on the letters",
    real: true,
  },
  footerCta: {
    src: "/images/sofer/sofer-11.jpg",
    altHe: "הסופר בעבודה, כתיבה על קלף באור העבודה",
    altEn: "The sofer in the atelier, writing on parchment under work lights",
    real: true,
  },
  craft: [
    {
      id: "consult",
      /** שיחה — פנים ברורות מול המצלמה */
      src: "/images/sofer/sofer-17.jpg",
      altHe: "שיחת ייעוץ, הרב יגאל מוכן לדבר על מה שצריך",
      altEn: "Consultation, Rabbi Yigal ready to talk about what you need",
      real: true,
      focus: "50% 16%",
      thumbFocus: "50% 14%",
      /** Desktop: portrait face for consult — must differ from ink stage */
      focusMd: "50% 12%",
      thumbFocusMd: "50% 10%",
    },
    {
      id: "ink",
      /** קלף ודיו — כתיבה על הקלף, לא זום על האוזן */
      src: "/images/sofer/sofer-15.jpg",
      altHe: "קלף ודיו ביד, הסופר כותב על הקלף",
      altEn: "Parchment and ink by hand, the sofer writing on the klaf",
      real: true,
      focus: "48% 42%",
      thumbFocus: "50% 40%",
      /** Desktop: landscape writing — distinct from consult portrait */
      srcMd: "/images/sofer/sofer-20.jpg",
      focusMd: "62% 36%",
      thumbFocusMd: "68% 32%",
    },
    {
      id: "proof",
      /** הגהה — יד על האותיות */
      src: "/images/sofer/sofer-16.jpg",
      altHe: "הגהה, בדיקת אותיות על הקלף",
      altEn: "Proofing, checking letters on the parchment",
      real: true,
      focus: "50% 45%",
      thumbFocus: "50% 42%",
      focusMd: "50% 48%",
      thumbFocusMd: "50% 45%",
    },
    {
      id: "meeting",
      /** הסופר בעבודה, באור העבודה */
      src: "/images/sofer/sofer-11.jpg",
      altHe: "הסופר בעבודה על הקלף, באור העבודה",
      altEn: "Meeting in Elad, the sofer in the atelier under work lights",
      real: true,
      focus: "42% 28%",
      thumbFocus: "45% 24%",
      focusMd: "40% 22%",
      thumbFocusMd: "42% 20%",
    },
  ],
} as const;
