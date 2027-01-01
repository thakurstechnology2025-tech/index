import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Get in Touch with Thakur's Technology",
  description:
    "Contact Thakur's Technology for website development, web applications, Android apps, IoT solutions and technology consultancy. Discuss your project with our team.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Thakur's Technology | Let's Discuss Your Project",
    description:
      "Have a project idea or need technical assistance? Get in touch with Thakur's Technology.",
    url: "/contact",
    type: "website",
  },
};

export default function ContactLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}