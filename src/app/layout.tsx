import type { Metadata } from "next";
import { headers } from "next/headers";
import { Assistant, Frank_Ruhl_Libre } from "next/font/google";
import { NonceProvider } from "@/components/NonceProvider";
import { SkipLinkHost } from "@/components/SkipLinkHost";
import "./globals.css";

const assistant = Assistant({
  variable: "--font-assistant",
  subsets: ["hebrew", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: true,
});

const frank = Frank_Ruhl_Libre({
  variable: "--font-frank",
  subsets: ["hebrew", "latin"],
  weight: ["400", "700"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "כתיבת ספרי תורה מהודרים | הרב יגאל עמרני | מכון מקור חכמה",
    template: "%s | מכון מקור חכמה",
  },
  description:
    "סופר הסת״ם המומחה הרב יגאל עמרני מזמין אתכם לזכות במצוות ספר תורה, כשר ומהודר, ספרדי או תימני. תפילין, מזוזות ומגילות. 32 שנות ניסיון, מכון סת״ם באלעד.",
  openGraph: {
    type: "website",
    locale: "he_IL",
    siteName: "מכון מקור חכמה",
    title: "כתיבת ספרי תורה מהודרים | הרב יגאל עמרני | מכון מקור חכמה",
    description:
      "מזמין אתכם לזכות במצוות ספר תורה, כשר וייחודי, למהדרין מן המהדרין. נכתב בידי סופר ירא שמים, מהקלף ועד הדיו עם תעודת כשרות.",
    // Static path + version query — busts WhatsApp/iMessage caches
    images: [
      {
        url: "/og-wa-v6.jpg",
        width: 1200,
        height: 1200,
        alt: "מכון מקור חכמה",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "כתיבת ספרי תורה מהודרים | הרב יגאל עמרני | מכון מקור חכמה",
    description:
      "ספרי תורה ספרדים ותימנים, כשרים ומהודרים, שכותב הרב יגאל עמרני, ב״ה 32 שנות ניסיון ועשיה מבורכת.",
    images: ["/og-wa-v6.jpg"],
  },
  icons: {
    icon: [{ url: "/logo.jpg", type: "image/jpeg" }],
    apple: "/logo.jpg",
    shortcut: "/logo.jpg",
  },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const h = await headers();
  const nonce = h.get("x-nonce") ?? undefined;

  return (
    <html lang="he" dir="rtl" className={`${assistant.variable} ${frank.variable} h-full`}>
      <body className="min-h-full font-body antialiased">
        <NonceProvider nonce={nonce}>
          <SkipLinkHost />
          {children}
        </NonceProvider>
      </body>
    </html>
  );
}
