import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { ThemeProvider } from "@/components/ThemeProvider";
import { StoreHoverProvider } from "@/components/store/StoreHoverProvider";
import { getSiteUrl } from "@/lib/site";
import { DARK_MODE_ENABLED } from "@/lib/theme";
import { ALT_NAMES, PERSON_NAME, SITE_KEYWORDS, siteJsonLd } from "@/lib/seo";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const siteUrl = getSiteUrl();
const siteTitle = `${PERSON_NAME} | Software Engineer — Mobile & Web, Full-Stack`;
const siteDescription =
  "Priyanshu Chavda — software engineer for mobile & web. Flutter, Django & React; shipped 16Arena (40K+ downloads). Open to full-time & remote contract roles.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: `%s | ${PERSON_NAME}`,
  },
  description: siteDescription,
  applicationName: PERSON_NAME,
  authors: [{ name: PERSON_NAME, url: siteUrl }],
  creator: PERSON_NAME,
  keywords: [...SITE_KEYWORDS, ...ALT_NAMES],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: PERSON_NAME,
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme={DARK_MODE_ENABLED ? undefined : "light"}
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {DARK_MODE_ENABLED && (
        <script
          dangerouslySetInnerHTML={{
            // Saved choice wins; otherwise follow the OS setting. Runs before paint, so no flash.
            __html: `(function(){var d=document.documentElement,t;try{t=localStorage.getItem('theme');}catch(e){}if(t!=='light'&&t!=='dark'){t=window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}d.setAttribute('data-theme',t);})();`,
          }}
        />
        )}
      </head>
      <body className={geistSans.className}>
        <script
          type="application/ld+json"
          // Person + WebSite schema: ties both name spellings to this site and its profiles.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd()).replace(/</g, "\\u003c") }}
        />
        <ThemeProvider>
          <StoreHoverProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
            <WhatsAppFloat />
            <Analytics />
          </StoreHoverProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}