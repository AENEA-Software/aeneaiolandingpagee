import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: {
    default: "Aenea - Healthcare AI & Mental Health",
    template: "%s | Aenea",
  },
  description:
    "Aenea builds healthcare AI technology, including chart summarization for clinicians, Aenea Mind for mental health and wellbeing, and Neoformic for state annual registration.",
  keywords: [
    "healthcare AI",
    "AI healthcare",
    "chart summarization",
    "mental health app",
    "mental wellbeing",
    "Aenea Mind",
    "state annual registration",
    "Aenea AI",
    "AI solutions",
    "Neoformic",
    "myaenea",
    "aeneaai",
    "AI technology",
  ],
  authors: [{ name: "Aenea AI, Inc." }],
  creator: "Aenea AI, Inc.",
  publisher: "Aenea AI, Inc.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aenea.io",
    siteName: "Aenea",
    title: "Aenea - Healthcare AI & Mental Health",
    description:
      "Aenea builds healthcare AI technology, including chart summarization for clinicians, Aenea Mind for mental health and wellbeing, and Neoformic for state annual registration.",
    images: [
      {
        url: "/images/aenea-logo.jpeg",
        width: 1200,
        height: 630,
        alt: "Aenea",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aenea - Healthcare AI & Mental Health",
    description: "Aenea builds healthcare AI technology, Aenea Mind for mental health, and Neoformic for state annual registration.",
    images: ["/images/aenea-logo.jpeg"],
    creator: "@aeneaai",
  },
  alternates: {
    canonical: "https://aenea.io",
  },
  category: "technology",
  icons: {
    icon: [
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    shortcut: "/icon.svg",
    apple: [
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
  },
    generator: 'AENEA AI'
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Aenea AI",
              url: "https://aenea.io",
              logo: "https://aenea.io/images/aenea-logo.jpeg",
              description:
                "Aenea builds healthcare AI technology, a mental health app, and Neoformic for state annual registration.",
              sameAs: ["https://aeneaai.com", "https://neoformic.com"],
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer service",
                availableLanguage: "English",
              },
              offers: [
                {
                  "@type": "Offer",
                  name: "Aenea for Healthcare",
                  description: "Summarize your charts with our tool",
                  url: "https://aeneaai.com",
                },
                {
                  "@type": "Offer",
                  name: "Aenea Mind",
                  description: "Mental health and wellbeing app, launching mid-2027",
                },
                {
                  "@type": "Offer",
                  name: "Neoformic",
                  description: "Pay your state annual registration with us",
                  url: "https://neoformic.com",
                },
              ],
            }),
          }}
        />
      </head>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
