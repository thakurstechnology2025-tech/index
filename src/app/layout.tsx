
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

export const metadata: Metadata = {
  metadataBase: new URL("https://thakurstechnology.vercel.app"),
  title: {
    default: "Thakur's Technology | Digital Solutions & Technology Consultancy",
    template: "%s | Thakur's Technology",
  },
  description:
    "Thakur's Technology transforms ideas into digital reality through website development, web applications, Android development, IoT solutions and technology consultancy.",
  applicationName: "Thakur's Technology",
  keywords: [
    "Thakur's Technology",
    "Website Development",
    "Web Application Development",
    "Android Development",
    "IoT Solutions",
    "Software Solutions",
    "Technology Consultancy",
  ],
  openGraph: {
    title: "Thakur's Technology | Ideas into Reality",
    description:
      "Technology solutions designed to turn your ideas into digital reality.",
    siteName: "Thakur's Technology",
    type: "website",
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
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
