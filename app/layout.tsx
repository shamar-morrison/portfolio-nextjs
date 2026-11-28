import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import type React from "react"
import { Toaster } from "sonner"
import "./globals.css"

const inter = localFont({
  src: [
    { path: "./fonts/inter-v3-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/inter-v3-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/inter-v3-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/inter-v3-700.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-inter",
  preload: true,
})

export const metadata: Metadata = {
  metadataBase: new URL("https://shamar.online"),
  title: "Shamar Morrison • Web & Mobile Engineer in Kingston, Jamaica",
  description:
    "Portfolio website for Shamar Morrison, a Full-Stack Web & Mobile Engineer in Kingston, Jamaica, specializing in modern, responsive applications. View projects and get in touch for collaboration.",
  keywords: [
    "Full-Stack Developer",
    "Web Developer",
    "Mobile Developer",
    "React",
    "Next.js",
    "Portfolio",
    "Shamar",
    "Engineer",
  ],
  authors: [{ name: "Shamar" }],
  creator: "Shamar",
  publisher: "Shamar",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shamar.online",
    siteName: "Shamar Portfolio",
    title: "Shamar Morrison • Web & Mobile Engineer in Kingston, Jamaica",
    description:
      "Portfolio website for Shamar Morrison, a Full-Stack Web & Mobile Engineer in Kingston, Jamaica, specializing in modern, responsive applications. View projects and get in touch for collaboration.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Shamar • Web & Mobile Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shamar Morrison • Web & Mobile Engineer in Kingston, Jamaica",
    description:
      "Portfolio website for Shamar Morrison, a Web & Mobile Engineer in Kingston, Jamaica, specializing in modern, responsive applications.",
    images: ["/og-image.png"],
    creator: "@theavgcoder",
    site: "@theavgcoder",
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  other: {
    "application-name": "Shamar Portfolio",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
    "apple-mobile-web-app-title": "Shamar Portfolio",
    "format-detection": "telephone=no",
    "mobile-web-app-capable": "yes",
    "msapplication-config": "/browserconfig.xml",
    "msapplication-TileColor": "#0f172a",
    "msapplication-tap-highlight": "no",
  },
}

export const viewport: Viewport = {
  themeColor: "#0f172a",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable}`} suppressHydrationWarning>
      <body className={`${inter.className} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Shamar Morrison",
              jobTitle: "Full-Stack Web & Mobile Engineer",
              description:
                "Full-Stack Engineer in Kingston, Jamaica, specializing in modern, responsive applications",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Kingston",
                addressCountry: "JM",
              },
              url: "https://shamar.online",
              sameAs: [
                "https://github.com/shamar-morrison",
                "https://www.linkedin.com/in/shamar-morrison-7b641b364/",
                "https://twitter.com/theavgcoder",
                "https://medium.com/@shamar.morrison2000",
              ],
              knowsAbout: [
                "Web Development",
                "Mobile Development",
                "React",
                "Next.js",
                "Full-Stack Development",
              ],
            }),
          }}
        />
        {children}
        <Toaster />
      </body>
    </html>
  )
}
