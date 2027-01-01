
import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/theme-provider";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const BASE_URL = "https://thakurstechnology.vercel.app";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Thakur's Technology",
  url: BASE_URL,
  logo: `${BASE_URL}/images/logo.png`,
  description:
    "Thakur's Technology provides website development, web application development, Android app development, IoT integration and technology consultancy.",
  email: "thakurstechnology.2025@gmail.com",
  telephone: "+91-9572786630",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jharsuguda",
    addressRegion: "Odisha",
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "Country",
    name: "India",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-9572786630",
    email: "thakurstechnology.2025@gmail.com",
    contactType: "customer service",
    areaServed: "IN",
    availableLanguage: ["English", "Hindi"],
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  title: {
    default:
      "Thakur's Technology | Website Development & Digital Solutions",
    template: "%s | Thakur's Technology",
  },

  description:
    "Thakur's Technology provides website development, web application development, Android app development, IoT integration and technology consultancy. Turning ideas into digital reality.",

  applicationName: "Thakur's Technology",

  keywords: [
    "Thakur's Technology",
    "Website Development Company",
    "Website Development Services",
    "Web Application Development",
    "Android App Development",
    "Custom Software Development",
    "IoT Integration Solutions",
    "Technology Consultancy",
    "Digital Solutions Company India",
    "Business Website Development",
  ],

  authors: [{ name: "Thakur's Technology" }],
  creator: "Thakur's Technology",
  publisher: "Thakur's Technology",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title:
      "Thakur's Technology | Ideas into Reality. Technology into Growth.",
    description:
      "Explore modern website development, web applications, Android apps, IoT solutions and technology consultancy from Thakur's Technology.",
    url: BASE_URL,
    siteName: "Thakur's Technology",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Thakur's Technology | Digital Solutions",
    description:
      "Turning your ideas into digital reality through innovative technology solutions.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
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
      suppressHydrationWarning
      className={`${outfit.variable} ${inter.variable}`}
    >
      <body className="min-h-screen font-sans antialiased">
        <body className="min-h-screen font-sans antialiased">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
            }}
          />

          <ThemeProvider>{children}</ThemeProvider>
        </body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
