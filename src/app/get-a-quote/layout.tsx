import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get a Project Quote | Thakur's Technology",
  description:
    "Request a project quote from Thakur's Technology. Share your requirements for website development, web applications, Android apps, IoT solutions or software development.",
  alternates: {
    canonical: "/get-a-quote",
  },
  openGraph: {
    title: "Get a Quote | Thakur's Technology",
    description:
      "Tell us about your project and get started with Thakur's Technology. Let's turn your ideas into digital reality.",
    url: "/get-a-quote",
    type: "website",
  },
};

export default function GetAQuoteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}