"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import type { Locale } from "@/content/copy";
import {
  readAnalyticsConsent,
  writeAnalyticsConsent,
  type ConsentValue,
} from "@/components/Analytics";

type Props = { locale: Locale };

function subscribeConsent(onStoreChange: () => void) {
  window.addEventListener("mc-analytics-consent", onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener("mc-analytics-consent", onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

/**
 * Light analytics consent — shown only when GA/Clarity env keys exist
 * and the visitor has not decided yet.
 */
export function ConsentBanner({ locale }: Props) {
  const hasAnalytics = Boolean(
    process.env.NEXT_PUBLIC_GA_ID || process.env.NEXT_PUBLIC_CLARITY_ID,
  );
  const consent = useSyncExternalStore(
    subscribeConsent,
    readAnalyticsConsent,
    () => "unknown" as ConsentValue,
  );
  const isHe = locale === "he";
  const privacyHref = isHe ? "/privacy" : "/en/privacy";

  if (!hasAnalytics || consent !== "unknown") return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={isHe ? "הסכמה לעוגיות אנליטיקס" : "Analytics cookie consent"}
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-stone/80 bg-parchment/95 p-4 shadow-contact backdrop-blur-md md:bottom-4 md:inset-x-auto md:start-4 md:max-w-md md:rounded-[var(--radius-md)] md:border"
    >
      <p className="text-sm leading-relaxed text-ink/80">
        {isHe
          ? "באישורכם בלבד, אנו נעזרים בכלי מדידה (אנליטיקס) כדי לשפר את האתר. פרטים ב"
          : "We use analytics to improve the site, only if you agree. See our "}
        <Link href={privacyHref} className="font-medium text-ink underline-offset-2 hover:underline">
          {isHe ? "מדיניות הפרטיות" : "Privacy Policy"}
        </Link>
        .
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          className="btn-primary min-h-10 px-4 text-sm"
          onClick={() => writeAnalyticsConsent(true)}
        >
          {isHe ? "מאשר מדידה" : "Accept analytics"}
        </button>
        <button
          type="button"
          className="inline-flex min-h-10 items-center justify-center border border-ink/15 bg-surface px-4 text-sm font-medium text-ink"
          onClick={() => writeAnalyticsConsent(false)}
        >
          {isHe ? "בלי מדידה" : "No analytics"}
        </button>
      </div>
    </div>
  );
}
