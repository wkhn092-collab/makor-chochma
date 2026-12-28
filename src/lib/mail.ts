import "server-only";

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { Resend } from "resend";
import { SITE, interestLabel, type InterestId } from "@/content/site";
import type { LeadInput } from "@/lib/validation/lead";
import { normalizeIlPhone } from "@/lib/validation/lead";
import { sanitizeHeaderValue } from "@/lib/sanitize";

const INK = "#4F3910";
const BRONZE = "#79705C";
const PARCHMENT = "#F2EFE9";
const CTA = "#6B4E1F";
const CARD = "#FFFcf7";
const RULE = "#E4D9C8";

/** Embedded logo — survives spam filters that block remote images */
const LOGO_CID = "makor-logo";

let logoAttachment:
  | {
      filename: string;
      content: Buffer;
      contentId: string;
      contentType: string;
      contentDisposition: "inline";
    }
  | null
  | undefined;

async function getLogoAttachment() {
  if (logoAttachment !== undefined) return logoAttachment;
  try {
    const content = await readFile(join(process.cwd(), "public/logo.jpg"));
    logoAttachment = {
      filename: "logo.jpg",
      content,
      contentId: LOGO_CID,
      contentType: "image/jpeg",
      contentDisposition: "inline",
    };
  } catch (err) {
    console.error("[lead:resend] logo read failed", err);
    logoAttachment = null;
  }
  return logoAttachment;
}

export async function sendLeadEmail(
  input: LeadInput,
): Promise<{ ok: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_TO_EMAIL || SITE.email;
  const from = process.env.LEAD_FROM_EMAIL || "onboarding@resend.dev";
  const cc = process.env.LEAD_CC_EMAIL;
  const fromName = SITE.brandShort;
  const replyTo = process.env.LEAD_REPLY_TO_EMAIL || SITE.email;

  if (!apiKey) {
    if (process.env.NODE_ENV === "production") {
      console.error("[lead:resend] RESEND_API_KEY missing in production");
      return { ok: false, error: "missing_resend" };
    }
    console.info("[lead:dev-no-resend]", {
      name: input.name,
      phone: normalizeIlPhone(input.phone),
      email: input.email,
      interest: input.interest,
      secondaryInterest: input.secondaryInterest,
      locale: input.locale,
    });
    return { ok: true };
  }

  const resend = new Resend(apiKey);
  const phone = normalizeIlPhone(input.phone);
  const safeName = sanitizeHeaderValue(input.name);
  const interestHe =
    interestLabel(input.interest as InterestId, "he") ?? input.interest;
  const interestEn =
    interestLabel(input.interest as InterestId, "en") ?? input.interest;
  const interestShown = input.locale === "en" ? interestEn : interestHe;
  const secondaryShown = input.secondaryInterest
    ? interestLabel(
        input.secondaryInterest as InterestId,
        input.locale === "en" ? "en" : "he",
      ) ?? input.secondaryInterest
    : null;

  const logo = await getLogoAttachment();
  const attachments = logo ? [logo] : undefined;

  const adminSubject = sanitizeHeaderValue(
    `פנייה חדשה · ${safeName} · ${interestHe}`,
  );

  const { data: adminData, error: adminError } = await resend.emails.send({
    from: `${fromName} <${from}>`,
    to: [to],
    ...(cc ? { cc: [cc] } : {}),
    replyTo,
    subject: adminSubject,
    attachments,
    html: buildAdminLeadHtml({
      name: safeName,
      phone,
      email: input.email,
      interest: interestHe,
      secondary: secondaryShown,
      locale: input.locale,
    }),
  });

  if (adminError) {
    console.error("[lead:resend]", {
      message: adminError.message,
      name: adminError.name,
      to,
      from,
    });
    return { ok: false, error: adminError.message };
  }
  console.info("[lead:resend] admin ok", { id: adminData?.id, to });

  const customerEmail = input.email?.trim();
  if (customerEmail) {
    const confirmSubject =
      input.locale === "en"
        ? sanitizeHeaderValue(`I received your details · ${SITE.brandShort}`)
        : sanitizeHeaderValue(`קיבלתי את הפרטים · ${SITE.brandShort}`);

    const { data: confirmData, error: confirmError } = await resend.emails.send({
      from: `${fromName} <${from}>`,
      to: [customerEmail],
      replyTo,
      subject: confirmSubject,
      attachments,
      html: buildCustomerConfirmHtml({
        name: safeName,
        interest: interestShown,
        locale: input.locale === "en" ? "en" : "he",
      }),
    });

    if (confirmError) {
      console.error("[lead:resend:confirm]", {
        message: confirmError.message,
        name: confirmError.name,
        to: customerEmail,
        from,
      });
    } else {
      console.info("[lead:resend] confirm ok", {
        id: confirmData?.id,
        to: customerEmail,
      });
    }
  } else {
    console.info("[lead:resend] confirm skipped — no customer email");
  }

  return { ok: true };
}

function siteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://makor-chochma.vercel.app"
  );
}

function logoImg(size: number): string {
  // CID first (embedded). HTTPS fallback if client ignores CID.
  return `<img src="cid:${LOGO_CID}" width="${size}" height="${size}" alt="${escapeHtml(SITE.brandShort)}" style="display:block;width:${size}px;height:${size}px;border-radius:${Math.round(size / 4.5)}px;border:1px solid ${RULE};object-fit:cover;" />`;
}

/** Institute contact (customer confirmation emails) */
function waUrl(): string {
  return `https://wa.me/${SITE.phoneE164}`;
}

function telUrl(): string {
  return `tel:+${SITE.phoneE164}`;
}

/** Lead phone → E.164 digits for wa.me / tel: (admin notification) */
function leadE164(ilPhone: string): string {
  const n = normalizeIlPhone(ilPhone);
  if (n.startsWith("0")) return `972${n.slice(1)}`;
  if (n.startsWith("972")) return n;
  return n.replace(/\D/g, "");
}

function leadWaUrl(ilPhone: string): string {
  return `https://wa.me/${leadE164(ilPhone)}`;
}

function leadTelUrl(ilPhone: string): string {
  return `tel:+${leadE164(ilPhone)}`;
}

/** Branded site link card — works in major email clients */
function siteLinkCard(opts: {
  href: string;
  label: string;
  hint: string;
  dir: "rtl" | "ltr";
}): string {
  const host = siteUrl().replace(/^https?:\/\//, "");
  const rtl = opts.dir === "rtl";
  const align = rtl ? "right" : "left";
  const textTd = `
          <td dir="${opts.dir}" align="${align}" style="padding:14px 16px;vertical-align:middle;text-align:${align};direction:${opts.dir};">
            <p style="margin:0 0 2px;font-size:11px;color:${BRONZE};font-family:Arial,Helvetica,sans-serif;direction:${opts.dir};text-align:${align};">
              ${escapeHtml(opts.hint)}
            </p>
            <p style="margin:0 0 2px;font-size:16px;font-weight:700;color:${INK};font-family:Arial,Helvetica,sans-serif;direction:${opts.dir};text-align:${align};">
              ${escapeHtml(opts.label)}
            </p>
            <p style="margin:0;font-size:13px;color:${CTA};font-family:Arial,Helvetica,sans-serif;direction:ltr;text-align:${align};unicode-bidi:isolate;">
              <span dir="ltr">${escapeHtml(host)}</span>
            </p>
          </td>`;
  const logoTd = `
          <td style="padding:14px 16px;width:56px;vertical-align:middle;" width="56">
            ${logoImg(44)}
          </td>`;
  // RTL: text on the right → put text cell first when dir=rtl so Gmail keeps order
  const cells = rtl ? `${textTd}${logoTd}` : `${logoTd}${textTd}`;
  return `
    <a href="${opts.href}" style="display:block;text-decoration:none;margin:22px 0 0;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${opts.dir}" style="border-collapse:collapse;border:1px solid ${RULE};border-radius:14px;overflow:hidden;background:${PARCHMENT};direction:${opts.dir};">
        <tr>
          ${cells}
        </tr>
      </table>
    </a>
  `;
}

function buildAdminLeadHtml(opts: {
  name: string;
  phone: string;
  email?: string | null;
  interest: string;
  secondary: string | null;
  locale: string;
}): string {
  const emailCell = opts.email
    ? `<a href="mailto:${escapeHtml(opts.email)}" style="color:${CTA};text-decoration:none;"><span dir="ltr" style="unicode-bidi:isolate;">${escapeHtml(opts.email)}</span></a>`
    : "—";
  const secondaryRow = opts.secondary
    ? row("עניין משני", escapeHtml(opts.secondary))
    : "";

  return emailShell({
    dir: "rtl",
    lang: "he",
    preheader: `פנייה מ־${opts.name} על ${opts.interest}`,
    // Two lines: Hebrew + LTR name — avoids Gmail overlapping mixed scripts
    titleHtml: `פנייה מ־${RLM}<br/><span dir="ltr" style="unicode-bidi:isolate;direction:ltr;display:inline-block;margin-top:4px;">${escapeHtml(opts.name)}</span>`,
    eyebrow: SITE.brand,
    body: `
      <p dir="rtl" style="margin:0 0 22px;font-size:16px;line-height:1.55;color:${BRONZE};direction:rtl;text-align:right;">
        להתקשר או לכתוב בוואטסאפ. אם מתאים, פגישה באלעד.${RLM}
      </p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;background:${PARCHMENT};border-radius:12px;overflow:hidden;">
        ${row("שם", ltrIsolate(opts.name))}
        ${row("טלפון", `<a href="${leadTelUrl(opts.phone)}" style="color:${CTA};text-decoration:none;">${ltrIsolate(opts.phone)}</a>`)}
        ${row("מייל", emailCell)}
        ${row("עניין", escapeHtml(opts.interest))}
        ${secondaryRow}
        ${row("שפה", escapeHtml(opts.locale === "he" ? "עברית" : opts.locale))}
      </table>
      <table role="presentation" cellpadding="0" cellspacing="0" dir="rtl" style="margin:28px 0 8px;direction:rtl;">
        <tr>
          <td align="right" style="padding:0 0 0 10px;">
            <a href="${leadTelUrl(opts.phone)}" style="${btnStyle()}">התקשרו</a>
          </td>
          <td align="right" style="padding:0;">
            <a href="${leadWaUrl(opts.phone)}" style="${btnStyle(true)}">וואטסאפ</a>
          </td>
        </tr>
      </table>
      ${siteLinkCard({
        href: siteUrl(),
        label: SITE.brand,
        hint: "לאתר",
        dir: "rtl",
      })}
    `,
  });
}

function buildCustomerConfirmHtml(opts: {
  name: string;
  interest: string;
  locale: "he" | "en";
}): string {
  const he = opts.locale === "he";
  const first = opts.name.trim().split(/\s+/)[0] || opts.name;

  if (he) {
    return emailShell({
      dir: "rtl",
      lang: "he",
      preheader: "קיבלתי את הפרטים. אצור קשר בהקדם, ללא התחייבות.",
      titleHtml: `תודה, ${ltrIsolate(first)}${RLM}`,
      eyebrow: SITE.brand,
      body: `
        <p dir="rtl" style="margin:0 0 14px;font-size:16px;line-height:1.65;color:${INK};direction:rtl;text-align:right;">
          קיבלתי את הפרטים, ואני מודה לכם על הפנייה.${RLM}
        </p>
        <p dir="rtl" style="margin:0 0 14px;font-size:16px;line-height:1.65;color:${BRONZE};direction:rtl;text-align:right;">
          ציינתם: <strong style="color:${INK};">${escapeHtml(opts.interest)}</strong>.
          אצור אתכם קשר בהקדם לשיחת ייעוץ, ללא התחייבות, ואתן מענה מקצועי לכל שאלה.
          אפשר להשיג אותי בימים א׳–ה׳, בין ${ltrIsolate("14:00")} ל־${ltrIsolate("20:00")}.${RLM}
        </p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="rtl" style="margin:22px 0;border-collapse:collapse;background:${PARCHMENT};border-radius:12px;direction:rtl;">
          <tr>
            <td dir="rtl" align="right" style="padding:18px 20px;font-size:14px;line-height:1.6;color:${BRONZE};direction:rtl;text-align:right;">
              בשיחה נבין יחד מה מתאים לכם, כולל רמת ההידור והמחיר. אם תרצו, נקבע פגישה באלעד, שבה אכיר אתכם ואת משפחתכם.${RLM}
            </td>
          </tr>
        </table>
        <p dir="rtl" style="margin:0 0 22px;font-size:14px;line-height:1.55;color:${BRONZE};direction:rtl;text-align:right;">
          אפשר גם להתקשר כבר עכשיו, ${escapeHtml(SITE.contactName)}:
          <a href="${telUrl()}" style="color:${CTA};text-decoration:none;">${ltrIsolate(SITE.phoneDisplay)}</a>${RLM}
        </p>
        <table role="presentation" cellpadding="0" cellspacing="0" dir="rtl" style="direction:rtl;">
          <tr>
            <td align="right" style="padding:0;">
              <a href="${waUrl()}" style="${btnStyle()}">וואטסאפ</a>
            </td>
          </tr>
        </table>
        ${siteLinkCard({
          href: `${siteUrl()}/#lead`,
          label: SITE.brand,
          hint: "לאתר",
          dir: "rtl",
        })}
      `,
    });
  }

  return emailShell({
    dir: "ltr",
    lang: "en",
    preheader: "I received your details and will be in touch soon, no obligation.",
    titleHtml: `Thank you, ${escapeHtml(first)}`,
    eyebrow: SITE.brandEn,
    body: `
      <p style="margin:0 0 14px;font-size:16px;line-height:1.65;color:${INK};">
        I received your details, and thank you for writing.
      </p>
      <p style="margin:0 0 14px;font-size:16px;line-height:1.65;color:${BRONZE};">
        You noted: <strong style="color:${INK};">${escapeHtml(opts.interest)}</strong>.
        I will be in touch soon for a consultation call, no obligation, with a professional answer to every question.
        You can reach me Sunday to Thursday, between 14:00 and 20:00.
      </p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:22px 0;border-collapse:collapse;background:${PARCHMENT};border-radius:12px;">
        <tr>
          <td style="padding:18px 20px;font-size:14px;line-height:1.6;color:${BRONZE};">
            On the call we will see together what suits you, including the level of hidur and the price. If you wish, we will set a meeting in Elad, where I will get to know you and your family.
          </td>
        </tr>
      </table>
      <p style="margin:0 0 22px;font-size:14px;line-height:1.55;color:${BRONZE};">
        You may also call right now, ${escapeHtml(SITE.contactNameEn)}:
        <a href="${telUrl()}" style="color:${CTA};text-decoration:none;"><span dir="ltr">${SITE.phoneDisplay}</span></a>
      </p>
      <table role="presentation" cellpadding="0" cellspacing="0">
        <tr>
          <td style="padding:0;">
            <a href="${waUrl()}" style="${btnStyle()}">WhatsApp</a>
          </td>
        </tr>
      </table>
      ${siteLinkCard({
        href: `${siteUrl()}/en#lead`,
        label: SITE.brandEn,
        hint: "To the site",
        dir: "ltr",
      })}
    `,
  });
}

function row(label: string, valueHtml: string): string {
  // Physical LTR columns + align/dir RTL: value left, label right — stable in Gmail
  return `
    <tr>
      <td dir="rtl" align="right" style="padding:14px 18px;border-bottom:1px solid ${RULE};font-size:16px;color:${INK};font-weight:700;vertical-align:top;text-align:right;direction:rtl;font-family:Arial,Helvetica,sans-serif;">
        ${valueHtml}
      </td>
      <td dir="rtl" align="right" style="padding:14px 18px;border-bottom:1px solid ${RULE};width:34%;font-size:13px;color:${BRONZE};vertical-align:top;text-align:right;direction:rtl;font-family:Arial,Helvetica,sans-serif;" width="34%">
        ${label}
      </td>
    </tr>
  `;
}

function btnStyle(outline = false): string {
  if (outline) {
    return `display:inline-block;padding:12px 20px;border-radius:999px;border:1px solid ${CTA};color:${CTA};background:transparent;font-size:14px;font-weight:700;text-decoration:none;`;
  }
  return `display:inline-block;padding:12px 20px;border-radius:999px;background:${CTA};color:#F7F1E6;font-size:14px;font-weight:700;text-decoration:none;`;
}

function emailShell(opts: {
  dir: "rtl" | "ltr";
  lang: string;
  preheader: string;
  /** Already-safe HTML (may include ltrIsolate spans) */
  titleHtml: string;
  eyebrow: string;
  body: string;
}): string {
  const align = opts.dir === "rtl" ? "right" : "left";
  const dirStyle = `direction:${opts.dir};text-align:${align};`;
  const font = "Arial,Helvetica,sans-serif";
  const plainTitle = opts.preheader.slice(0, 80);
  return `<!DOCTYPE html>
<html lang="${opts.lang}" dir="${opts.dir}">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${escapeHtml(plainTitle)}</title>
</head>
<body dir="${opts.dir}" style="margin:0;padding:0;background:${PARCHMENT};${dirStyle}">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;" dir="${opts.dir}">
    ${escapeHtml(opts.preheader)}
  </div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${opts.dir}" style="background:${PARCHMENT};padding:28px 12px;${dirStyle}">
    <tr>
      <td align="center" dir="${opts.dir}">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${opts.dir}" style="max-width:560px;background:${CARD};border-radius:18px;overflow:hidden;border:1px solid ${RULE};${dirStyle}">
          <tr>
            <td style="height:6px;background:${CTA};font-size:0;line-height:0;">&nbsp;</td>
          </tr>
          <tr>
            <td dir="${opts.dir}" align="${align}" style="padding:22px 28px 4px;${dirStyle}">
              <a href="${siteUrl()}" style="text-decoration:none;display:inline-block;">
                ${logoImg(72)}
              </a>
              <p dir="${opts.dir}" style="margin:14px 0 8px;font-size:12px;color:${BRONZE};font-family:${font};${dirStyle}">
                ${escapeHtml(opts.eyebrow)}${opts.dir === "rtl" ? RLM : ""}
              </p>
              <h1 dir="${opts.dir}" style="margin:0 0 6px;font-size:26px;line-height:1.4;color:${INK};font-weight:700;font-family:${font};${dirStyle}">
                ${opts.titleHtml}
              </h1>
            </td>
          </tr>
          <tr>
            <td dir="${opts.dir}" align="${align}" style="padding:8px 28px 28px;font-family:${font};${dirStyle}">
              ${opts.body}
            </td>
          </tr>
          <tr>
            <td dir="${opts.dir}" align="${align}" style="padding:18px 28px 24px;border-top:1px solid ${RULE};background:#FBF7F0;${dirStyle}">
              <p dir="${opts.dir}" style="margin:0;font-size:12px;line-height:1.55;color:${BRONZE};font-family:${font};${dirStyle}">
                ${escapeHtml(SITE.brand)} · ${escapeHtml(SITE.addressHe)}${opts.dir === "rtl" ? RLM : ""}<br/>
                <a href="${telUrl()}" style="color:${CTA};text-decoration:none;">${ltrIsolate(SITE.phoneDisplay)}</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function escapeHtml(s: string): string {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/** Keep Latin/numbers from reversing inside Hebrew (Gmail bidi) */
function ltrIsolate(text: string): string {
  return `<span dir="ltr" style="unicode-bidi:isolate;direction:ltr;display:inline-block;">${escapeHtml(text)}</span>`;
}

/** Invisible RLM — keeps Hebrew punctuation on the correct side */
const RLM = "&#x200F;";
