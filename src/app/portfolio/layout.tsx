import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Portfolio | Website & Application Projects",
  description:
    "Explore the portfolio of Thakur's Technology, featuring website development, web application concepts and Android application projects built with modern technologies.",
  alternates: {
    canonical: "/portfolio",
  },
  openGraph: {
    title: "Portfolio | Thakur's Technology",
    description:
      "Discover website development, web application and Android project showcases from Thakur's Technology.",
    url: "/portfolio",
    type: "website",
  },
};

export default function PortfolioLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}