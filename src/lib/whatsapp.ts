import { SITE } from "@/content/site";
import type { Locale } from "@/content/copy";

export function whatsappUrl(text: string): string {
  const q = encodeURIComponent(text);
  return `https://wa.me/${SITE.phoneE164}?text=${q}`;
}

export function waPrefill(
  locale: Locale,
  interestLabel?: string | null,
  secondaryLabel?: string | null,
): string {
  if (locale === "he") {
    if (interestLabel && secondaryLabel) {
      return `שלום הרב יגאל, הגעתי דרך האתר של מכון מקור חכמה, בעניין ${interestLabel}, וגם בעניין ${secondaryLabel}. אשמח שנדבר.`;
    }
    if (interestLabel) {
      return `שלום הרב יגאל, הגעתי דרך האתר של מכון מקור חכמה, בעניין ${interestLabel}. אשמח שנדבר.`;
    }
    return "שלום הרב יגאל, הגעתי דרך האתר של מכון מקור חכמה ואשמח לשיחת ייעוץ.";
  }
  if (interestLabel && secondaryLabel) {
    return `Hello Rabbi Yigal, I found Makor Chochma online. I’m writing about: ${interestLabel}, and also ${secondaryLabel}. I would appreciate a consultation.`;
  }
  if (interestLabel) {
    return `Hello Rabbi Yigal, I found Makor Chochma online. I’m writing about: ${interestLabel}. I would appreciate a consultation.`;
  }
  return "Hello Rabbi Yigal, I found Makor Chochma online and would appreciate a consultation.";
}
