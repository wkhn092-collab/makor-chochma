import "server-only";

export type TurnstileVerifyResult = {
  ok: boolean;
  errors?: string[];
  /** Ops-only classification for logs / health — never show raw to visitors */
  kind?: "config" | "token" | "network" | "unknown";
};

function cleanSecret(raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  // Trim whitespace and accidental pasted "\n" / quotes from Vercel UI
  return raw
    .trim()
    .replace(/^["']|["']$/g, "")
    .replace(/\\n$/g, "")
    .replace(/\r?\n/g, "")
    .trim();
}

function runtimeEnv(name: string): string | undefined {
  // Dynamic key access — prevents Next from inlining a stale/empty value at build time
  return process.env[name];
}

function classify(errors: string[]): TurnstileVerifyResult["kind"] {
  if (
    errors.some((e) =>
      [
        "missing-input-secret",
        "invalid-input-secret",
        "secret-equals-sitekey",
      ].includes(e),
    )
  ) {
    return "config";
  }
  if (
    errors.some((e) =>
      [
        "missing-input-response",
        "invalid-input-response",
        "timeout-or-duplicate",
      ].includes(e),
    )
  ) {
    return "token";
  }
  if (errors.some((e) => e.startsWith("http-"))) return "network";
  return "unknown";
}

function secretFingerprint(secret: string): string {
  if (secret.length < 10) return `len:${secret.length}`;
  return `${secret.slice(0, 6)}…${secret.slice(-4)} (len ${secret.length})`;
}

export async function verifyTurnstile(
  token: string | undefined,
  ip?: string | null,
): Promise<TurnstileVerifyResult> {
  const secret = cleanSecret(runtimeEnv("TURNSTILE_SECRET_KEY"));
  const siteKey = cleanSecret(runtimeEnv("NEXT_PUBLIC_TURNSTILE_SITE_KEY"));

  if (!secret) {
    if (!siteKey) return { ok: true };
    console.error("[turnstile] TURNSTILE_SECRET_KEY missing/empty after clean");
    return {
      ok: false,
      errors: ["missing-input-secret"],
      kind: "config",
    };
  }
  if (!token?.trim()) {
    console.error("[turnstile] missing token");
    return {
      ok: false,
      errors: ["missing-input-response"],
      kind: "token",
    };
  }

  if (siteKey && secret === siteKey) {
    console.error("[turnstile] secret equals site key — keys swapped");
    return {
      ok: false,
      errors: ["secret-equals-sitekey"],
      kind: "config",
    };
  }

  const body = new URLSearchParams();
  body.set("secret", secret);
  body.set("response", token.trim());
  // Helps Cloudflare score; ignore placeholder IPs from local/dev
  if (ip && ip !== "unknown" && ip !== "::1" && ip !== "127.0.0.1") {
    body.set("remoteip", ip);
  }

  const res = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      body,
      headers: { "content-type": "application/x-www-form-urlencoded" },
      cache: "no-store",
    },
  );
  if (!res.ok) {
    console.error("[turnstile] siteverify HTTP", res.status, {
      secret: secretFingerprint(secret),
    });
    return {
      ok: false,
      errors: [`http-${res.status}`],
      kind: "network",
    };
  }
  const data = (await res.json()) as {
    success?: boolean;
    "error-codes"?: string[];
  };
  if (!data.success) {
    const errors = data["error-codes"] ?? ["unknown"];
    const kind = classify(errors);
    console.error("[turnstile] siteverify failed", {
      errors,
      kind,
      secret: secretFingerprint(secret),
      siteKeyPrefix: siteKey?.slice(0, 10),
      tokenLen: token.trim().length,
    });
    return { ok: false, errors, kind };
  }
  return { ok: true };
}
