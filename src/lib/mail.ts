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
        ? sanitizeHeaderValue(`We got your message · ${SITE.brandShort}`)
        : sanitizeHeaderValue(`קיבלנו את הפנייה · ${SITE.brandShort}`);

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
  return `
    <a href="${opts.href}" style="display:block;text-decoration:none;margin:22px 0 0;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border:1px solid ${RULE};border-radius:14px;overflow:hidden;background:${PARCHMENT};">
        <tr>
          <td style="padding:14px 16px;width:56px;vertical-align:middle;">
            ${logoImg(44)}
          </td>
          <td style="padding:14px 16px 14px 0;vertical-align:middle;text-align:${opts.dir === "rtl" ? "right" : "left"};">
            <p style="margin:0 0 2px;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:${BRONZE};font-family:Arial,Helvetica,sans-serif;">
              ${escapeHtml(opts.hint)}
            </p>
            <p style="margin:0 0 2px;font-size:16px;font-weight:700;color:${INK};font-family:Georgia,'Times New Roman',serif;">
              ${escapeHtml(opts.label)}
            </p>
            <p style="margin:0;font-size:13px;color:${CTA};font-family:Arial,Helvetica,sans-serif;direction:ltr;text-align:${opts.dir === "rtl" ? "right" : "left"};">
              ${escapeHtml(host)} →
            </p>
          </td>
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
    ? `<a href="mailto:${escapeHtml(opts.email)}" style="color:${CTA};text-decoration:none;"><span dir="ltr">${escapeHtml(opts.email)}</span></a>`
    : "—";
  const secondaryRow = opts.secondary
    ? row("עניין משני", escapeHtml(opts.secondary))
    : "";

  return emailShell({
    dir: "rtl",
    lang: "he",
    preheader: `פנייה מ־${opts.name} על ${opts.interest}`,
    title: `פנייה מ־${opts.name}`,
    eyebrow: SITE.brand,
    body: `
      <p style="margin:0 0 22px;font-size:16px;line-height:1.55;color:${BRONZE};">
        להתקשר או לכתוב בוואטסאפ. אם מתאים, פגישה באלעד.
      </p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="rtl" style="border-collapse:collapse;background:${PARCHMENT};border-radius:12px;overflow:hidden;direction:rtl;">
        ${row("שם", escapeHtml(opts.name))}
        ${row("טלפון", `<a href="${leadTelUrl(opts.phone)}" style="color:${CTA};text-decoration:none;"><span dir="ltr">${escapeHtml(opts.phone)}</span></a>`)}
        ${row("מייל", emailCell)}
        ${row("עניין", escapeHtml(opts.interest))}
        ${secondaryRow}
        ${row("שפה", escapeHtml(opts.locale === "he" ? "עברית" : opts.locale))}
      </table>
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin:28px 0 8px;">
        <tr>
          <td style="padding:0 0 0 10px;">
            <a href="${leadTelUrl(opts.phone)}" style="${btnStyle()}">התקשרו</a>
          </td>
          <td style="padding:0;">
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
      preheader: "קיבלנו. נחזור לשיחה קצרה, בלי התחייבות.",
      title: `תודה, ${escapeHtml(first)}`,
      eyebrow: SITE.brand,
      body: `
        <p style="margin:0 0 14px;font-size:16px;line-height:1.65;color:${INK};">
          קיבלנו את מה ששלחתם.
        </p>
        <p style="margin:0 0 14px;font-size:16px;line-height:1.65;color:${BRONZE};">
          ציינתם: <strong style="color:${INK};">${escapeHtml(opts.interest)}</strong>.
          נחזור אליכם לשיחה קצרה, בלי התחייבות.
          מענים בין 13:30 ל־20:30, בתיאום מראש.
        </p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:22px 0;border-collapse:collapse;background:${PARCHMENT};border-radius:12px;">
          <tr>
            <td style="padding:18px 20px;font-size:14px;line-height:1.6;color:${BRONZE};">
              בשיחה נבין יחד מה מתאים, כולל הידור ומחיר. אם תרצו, נקבע פגישה באלעד.
            </td>
          </tr>
        </table>
        <p style="margin:0 0 22px;font-size:14px;line-height:1.55;color:${BRONZE};">
          אפשר גם עכשיו, ${escapeHtml(SITE.contactName)} ·
          <a href="${telUrl()}" style="color:${CTA};text-decoration:none;"><span dir="ltr">${SITE.phoneDisplay}</span></a>
        </p>
        <table role="presentation" cellpadding="0" cellspacing="0">
          <tr>
            <td style="padding:0;">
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
    preheader: "Got it. We'll call for a short talk, no obligation.",
    title: `Thank you, ${escapeHtml(first)}`,
    eyebrow: SITE.brandEn,
    body: `
      <p style="margin:0 0 14px;font-size:16px;line-height:1.65;color:${INK};">
        We got what you sent.
      </p>
      <p style="margin:0 0 14px;font-size:16px;line-height:1.65;color:${BRONZE};">
        You noted: <strong style="color:${INK};">${escapeHtml(opts.interest)}</strong>.
        We'll call you for a short talk, no obligation.
        We answer between 13:30 and 20:30, by appointment.
      </p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:22px 0;border-collapse:collapse;background:${PARCHMENT};border-radius:12px;">
        <tr>
          <td style="padding:18px 20px;font-size:14px;line-height:1.6;color:${BRONZE};">
            On the call we'll figure out what fits, including hidur and price. If you want, we'll set a meeting in Elad.
          </td>
        </tr>
      </table>
      <p style="margin:0 0 22px;font-size:14px;line-height:1.55;color:${BRONZE};">
        Or reach us now, ${escapeHtml(SITE.contactNameEn)} ·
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
  return `
    <tr>
      <td dir="rtl" align="right" style="padding:14px 18px;border-bottom:1px solid ${RULE};width:34%;font-size:13px;color:${BRONZE};vertical-align:top;text-align:right;font-family:Arial,Helvetica,sans-serif;">
        ${label}
      </td>
      <td dir="rtl" align="right" style="padding:14px 18px;border-bottom:1px solid ${RULE};font-size:16px;color:${INK};font-weight:700;vertical-align:top;text-align:right;font-family:Arial,Helvetica,sans-serif;">
        ${valueHtml}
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
  title: string;
  eyebrow: string;
  body: string;
}): string {
  const align = opts.dir === "rtl" ? "right" : "left";
  return `<!DOCTYPE html>
<html lang="${opts.lang}" dir="${opts.dir}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${escapeHtml(opts.title)}</title>
</head>
<body style="margin:0;padding:0;background:${PARCHMENT};">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">
    ${escapeHtml(opts.preheader)}
  </div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${PARCHMENT};padding:28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:${CARD};border-radius:18px;overflow:hidden;border:1px solid ${RULE};">
          <tr>
            <td style="height:6px;background:${CTA};font-size:0;line-height:0;">&nbsp;</td>
          </tr>
          <tr>
            <td style="padding:22px 28px 4px;text-align:${align};">
              <a href="${siteUrl()}" style="text-decoration:none;display:inline-block;">
                ${logoImg(72)}
              </a>
              <p style="margin:14px 0 8px;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:${BRONZE};font-family:Arial,Helvetica,sans-serif;">
                ${escapeHtml(opts.eyebrow)}
              </p>
              <h1 style="margin:0 0 6px;font-size:26px;line-height:1.25;color:${INK};font-weight:700;font-family:Georgia,'Times New Roman',serif;">
                ${escapeHtml(opts.title)}
              </h1>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 28px 28px;text-align:${align};font-family:Georgia,'Times New Roman',serif;">
              ${opts.body}
            </td>
          </tr>
          <tr>
            <td style="padding:18px 28px 24px;border-top:1px solid ${RULE};text-align:${align};background:#FBF7F0;">
              <p style="margin:0;font-size:12px;line-height:1.55;color:${BRONZE};font-family:Arial,Helvetica,sans-serif;">
                ${escapeHtml(SITE.brand)} · ${escapeHtml(SITE.addressHe)}<br/>
                <a href="${telUrl()}" style="color:${CTA};text-decoration:none;"><span dir="ltr">${SITE.phoneDisplay}</span></a>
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
