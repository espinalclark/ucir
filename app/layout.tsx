import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Funnel_Display, DM_Sans, DM_Mono } from "next/font/google";
import { site } from "@/content/site";
import { SmoothScroll } from "@/components/effects/SmoothScroll";
import { SmokeBackground } from "@/components/effects/SmokeBackground";
import "lenis/dist/lenis.css";
import "./globals.css";

const funnel = Funnel_Display({ subsets: ["latin"], variable: "--font-funnel", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });
const dmMono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-dm-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s — ${site.name}` },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "es_PE",
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#040407",
  colorScheme: "dark",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Genera la página en cada visita para que Next.js aplique el nonce de la CSP (proxy.ts)
  await headers();

  return (
    <html
      lang="es"
      className={`${funnel.variable} ${dmSans.variable} ${dmMono.variable}`}
      suppressHydrationWarning
    >
      <body className="relative isolate min-h-dvh bg-bg text-fg">
        <SmokeBackground />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
