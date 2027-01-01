import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  MessageSquareQuote,
  Star,
  Users,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Client Testimonials | Thakur's Technology",
  description:
    "Learn about the values and service commitments behind Thakur's Technology. Discover our focus on transparency, communication, quality and client satisfaction.",
  alternates: {
    canonical: "/testimonials",
  },
  openGraph: {
    title: "Client Testimonials | Thakur's Technology",
    description:
      "Discover the principles that guide Thakur's Technology in building trusted client relationships and delivering digital solutions.",
    url: "/testimonials",
    type: "website",
  },
};

const benefits = [
  {
    icon: ShieldCheck,
    title: "Trust & Transparency",
    description:
      "We believe in clear communication, honest discussions and transparent project expectations.",
  },
  {
    icon: HeartHandshake,
    title: "Client Collaboration",
    description:
      "Our clients remain involved throughout the development journey.",
  },
  {
    icon: Sparkles,
    title: "Quality Commitment",
    description:
      "We focus on delivering practical solutions aligned with client requirements.",
  },
];

export default function TestimonialsPage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Navbar />

      {/* Hero */}
      <section className="relative grid-pattern py-20 sm:py-28">
        <div className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-secondary/10 blur-[110px]" />

        <div className="container-shell relative">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <MessageSquareQuote size={15} />
              Client Experiences
            </span>

            <h1 className="mt-7 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Relationships Built on{" "}
              <span className="gradient-text">Trust & Quality.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
              Every project is an opportunity to build a strong relationship.
              We value client feedback and continuously work to improve the
              experience we deliver.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials empty state */}
      <section className="section-padding bg-surface/40">
        <div className="container-shell">
          <div className="mx-auto max-w-3xl rounded-3xl border border-border bg-surface px-6 py-14 text-center shadow-xl shadow-black/5 sm:px-12">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-primary/10 text-primary">
              <MessageSquareQuote size={38} />
            </div>

            <h2 className="mt-7 text-2xl font-bold sm:text-3xl">
              Your Experience Matters to Us.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">
              We look forward to sharing genuine experiences and feedback
              from our clients here. As our project portfolio grows, this
              space will showcase the relationships and results we build
              together.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-1 text-amber-500">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  size={22}
                  className="fill-current opacity-60"
                />
              ))}
            </div>

            <p className="mt-3 text-xs text-muted">
              Genuine client feedback will appear here.
            </p>

            <Link
              href="/contact"
              className="brand-gradient mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5"
            >
              Start a Conversation
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Our commitments */}
      <section className="section-padding">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Our Commitment
            </span>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              What Clients Can Expect
            </h2>

            <p className="mt-4 leading-7 text-muted">
              We aim to make every collaboration straightforward,
              productive and focused on the client&apos;s goals.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {benefits.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border bg-surface p-7 transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon size={26} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold">{item.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-muted">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Feedback CTA */}
      <section className="container-shell pb-20">
        <div className="relative overflow-hidden rounded-3xl brand-gradient px-7 py-14 text-center text-white sm:px-12">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/15" />
          <div className="pointer-events-none absolute -bottom-28 -left-16 h-64 w-64 rounded-full border border-white/15" />

          <div className="relative mx-auto max-w-2xl">
            <Users size={34} className="mx-auto mb-5" />

            <h2 className="text-3xl font-bold sm:text-4xl">
              Let&apos;s Create a Great Experience.
            </h2>

            <p className="mt-4 leading-7 text-white/80">
              Have a project in mind? We would love to understand your
              requirements and explore how we can work together.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5"
            >
              Contact Us
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
