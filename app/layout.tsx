import type { Metadata, Viewport } from "next"
import { Anek_Devanagari } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { profile } from "@/lib/content"
import "./globals.css"

// One variable family for both scripts, so Nepali and English share a voice.
const anek = Anek_Devanagari({
  subsets: ["latin", "devanagari"],
  axes: ["wdth"],
  variable: "--font-anek",
})

const description =
  "Ashutosh Neupane is a software developer in Kathmandu who builds Next.js frontends, Frappe and Node.js backends, and software for Nepal's businesses and public offices."

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: "Ashutosh Neupane, software developer in Kathmandu",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: "Ashutosh Neupane, software developer in Kathmandu",
    description,
    images: [{ url: "/projects/nepal-civic-dashboard.jpg", width: 1440, height: 900, alt: "Nepal Civic officer dashboard" }],
  },
  twitter: { card: "summary_large_image" },
}

export const viewport: Viewport = { themeColor: "#dcebf0" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={anek.variable} data-scroll-behavior="smooth">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
