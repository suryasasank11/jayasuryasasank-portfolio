import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import Backdrop from "@/components/backdrop/Backdrop";
import Cursor from "@/components/backdrop/Cursor";
import Navbar from "@/components/nav/Navbar";
import CommandPalette from "@/components/nav/CommandPalette";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Toast from "@/components/ui/Toast";
import Konami from "@/components/ui/Konami";
import Footer from "@/components/sections/Footer";
import localFont from "next/font/local";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import { site } from "@/data/site";

/* Self-hosted variable fonts, so the build never depends on a font CDN. Licenses are in src/fonts. */
const spaceGrotesk = localFont({ src: "../fonts/space-grotesk-latin-wght-normal.woff2", variable: "--font-space-grotesk", weight: "300 700", display: "swap" });
const inter = localFont({ src: "../fonts/inter-latin-wght-normal.woff2", variable: "--font-inter", weight: "100 900", display: "swap" });
const jetbrains = localFont({ src: "../fonts/jetbrains-mono-latin-wght-normal.woff2", variable: "--font-jetbrains", weight: "100 800", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.headline}`, template: `%s | Jaya Tumuluri` },
  description: site.subheading,
  openGraph: { type: "website", siteName: site.name, title: `${site.name} — ${site.headline}`, description: site.subheading, images: [{ url: "/og.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Data & AI Engineer",
  alumniOf: [
    "Virginia Commonwealth University",
    "Prasad V. Potluri Siddhartha Institute of Technology",
  ],
  email: `mailto:${site.email}`,
  telephone: site.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Richmond",
    addressRegion: "VA",
    addressCountry: "US",
  },
  sameAs: [site.github, site.linkedin],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrains.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <ScrollProgress />
          <Backdrop />
          <Cursor />
          <Navbar />
          <main className="relative z-[2]">{children}</main>
          <Footer />
          <CommandPalette />
          <Toast />
          <Konami />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}