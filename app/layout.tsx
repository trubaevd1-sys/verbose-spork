import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Manrope, Piazzolla } from "next/font/google";
import { siteConfig } from "@/content/site";
import { Analytics } from "@/components/layout/Analytics";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { OrganizationJsonLd } from "@/components/layout/OrganizationJsonLd";
import { Providers } from "@/components/layout/Providers";
import { siteUrl } from "@/lib/site-url";
import { MobileCta } from "@/components/layout/MobileCta";
import { assertContactsForStaticExport } from "@/lib/assert-contacts";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

// Заголовки: сучасна антиква з добре опрацьованою кирилицею (є курсив)
const piazzolla = Piazzolla({
  variable: "--font-piazzolla",
  subsets: ["latin", "cyrillic"],
  style: ["normal", "italic"],
  display: "swap",
});

// Дрібні позначки й ціни
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteConfig.seo.defaultTitle,
    template: siteConfig.seo.titleTemplate,
  },
  description: siteConfig.seo.description,
  keywords: [...siteConfig.seo.keywords],
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.description,
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0F",
  colorScheme: "dark",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // GitHub Pages: без Telegram і email збірка падає (див. lib/assert-contacts.ts)
  assertContactsForStaticExport();
  return (
    <html lang="uk" className={`${manrope.variable} ${piazzolla.variable} ${plexMono.variable}`}>
      <body>
        <Providers>
          <Header />
          <main id="main" className="pt-[calc(var(--header-h)+env(safe-area-inset-top))]">
            {children}
          </main>
          <Footer />
          <MobileCta />
        </Providers>
        <OrganizationJsonLd />
        <Analytics />
      </body>
    </html>
  );
}
