import "./globals.css";
import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Serif } from 'next/font/google'
import ClientEnhancements from "@/components/ClientEnhancements";
import { LanguageProvider } from "@/lib/language";

const plexSerif = IBM_Plex_Serif({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plex-serif',
  display: 'swap'
})
const plexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-plex-sans',
  display: 'swap'
})

export const metadata: Metadata = {
  title: {
    default: "Alfredo Da Gonza | Backend Developer",
    template: "%s | Alfredo Da Gonza",
  },
  description: "Backend developer portfolio focused on API security, service integrations, and reliable backend systems.",
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico" },
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Alfredo Da Gonza | Backend Developer",
    description: "Backend systems, API security, service integrations, and selected development work.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Alfredo Da Gonza portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alfredo Da Gonza | Backend Developer",
    description: "Backend systems, API security, service integrations, and selected development work.",
    images: ["/opengraph-image"],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${plexSerif.variable} ${plexSans.variable}`}>
      <body className="bg-primary-black text-text-primary font-sans overflow-x-hidden">
        <LanguageProvider>
          <ClientEnhancements />
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}
