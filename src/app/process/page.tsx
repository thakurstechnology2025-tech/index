import type { Metadata } from "next";
import Link from "next/link";

import {
  Search,
  ClipboardList,
  Palette,
  Code2,
  ShieldCheck,
  Rocket,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Our Process | How We Build Digital Solutions",
  description:
    "Discover the six-step development process at Thakur's Technology, from understanding your requirements and planning to design, development, testing, launch and ongoing support.",
  alternates: {
    canonical: "/process",
  },
  openGraph: {
    title: "Our Development Process | Thakur's Technology",
    description:
      "Learn how we transform your ideas into digital solutions through transparent communication, thoughtful planning and structured development.",
    url: "/process",
    type: "website",
  },
};

const processSteps = [
  {
    number: "01",
    title: "Discover & Understand",
    description:
      "We begin by understanding your business, goals, target audience and the challenges you want to solve.",
    icon: Search,
    color: "from-blue-500 to-cyan-400",
    points: [
      "Understand your requirements",
      "Identify business objectives",
      "Discuss expectations and possibilities",
    ],
  },
  {
    number: "02",
    title: "Plan & Strategize",
    description:
      "We create a clear project roadmap, define the scope and select the right technologies for your needs.",
    icon: ClipboardList,
    color: "from-violet-500 to-purple-400",
    points: [
      "Define project scope",
      "Prepare the development roadmap",
      "Select suitable technologies",
    ],
  },
  {
    number: "03",
    title: "Design & Experience",
    description:
      "We shape your ideas into an attractive, intuitive and user-friendly design that reflects your vision.",
    icon: Palette,
    color: "from-pink-500 to-rose-400",
    points: [
      "Create the visual direction",
      "Design responsive interfaces",
      "Refine based on your feedback",
    ],
  },
  {
    number: "04",
    title: "Develop & Integrate",
    description:
      "Our development process turns approved designs and plans into a functional digital solution.",
    icon: Code2,
    color: "from-blue-600 to-indigo-400",
    points: [
      "Build the required features",
      "Integrate necessary technologies",
      "Keep you updated on progress",
    ],
  },
  {
    number: "05",
    title: "Test & Refine",
    description:
      "We carefully review the solution, identify issues and refine the experience before delivery.",
    icon: ShieldCheck,
    color: "from-emerald-500 to-teal-400",
    points: [
      "Test functionality",
      "Check responsiveness and usability",
      "Resolve identified issues",
    ],
  },
  {
    number: "06",
    title: "Launch & Support",
    description:
      "Once everything is ready, we help launch your solution and remain available for ongoing support.",
    icon: Rocket,
    color: "from-orange-500 to-amber-400",
    points: [
      "Prepare for deployment",
      "Assist with the launch",
      "Provide maintenance and support",
    ],
  },
];

export default function ProcessPage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Navbar />

      {/* Hero */}
      <section className="relative isolate border-b border-border">
        <div className="absolute inset-0 -z-10 grid-pattern opacity-60" />

        <div className="absolute -top-32 left-1/2 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]" />

        <div className="container-shell py-24 text-center sm:py-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-semibold tracking-[0.16em] text-primary uppercase">
            <span className="h-2 w-2 rounded-full bg-primary" />
            How We Work
          </span>

          <h1 className="mx-auto mt-7 max-w-4xl text-4xl leading-tight font-bold tracking-tight sm:text-5xl lg:text-6xl">
            A Clear Process.
            <br />
            <span className="gradient-text">
              Meaningful Results.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            Great digital solutions begin with clear communication and
            thoughtful planning. Our structured approach keeps you involved
            from the first conversation to the final delivery.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="brand-gradient inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-1"
            >
              Start Your Project
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-7 py-3.5 text-sm font-semibold transition hover:border-primary hover:text-primary"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      {/* Process overview */}
      <section className="container-shell py-20 sm:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold tracking-[0.18em] text-primary uppercase">
            Our Approach
          </span>

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            From Your Idea to the Final Product
          </h2>

          <p className="mt-5 leading-8 text-muted">
            Every project is different, but our commitment remains the same:
            understand your vision, communicate transparently and deliver a
            solution that serves your goals.
          </p>
        </div>

        <div className="relative mx-auto mt-16 max-w-5xl">
          <div className="absolute top-10 bottom-10 left-8 hidden w-px bg-gradient-to-b from-primary via-secondary to-accent md:block" />

          <div className="space-y-7">
            {processSteps.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className="relative grid gap-6 rounded-3xl border border-border bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 sm:p-8 md:grid-cols-[90px_1fr]"
                >
                  <div className="relative z-10 flex items-start">
                    <div
                      className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${step.color} text-white shadow-lg`}
                    >
                      <Icon size={27} strokeWidth={1.8} />
                    </div>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs font-bold tracking-widest text-primary">
                        STEP {step.number}
                      </span>

                      <span className="h-px w-8 bg-border" />

                      <span className="text-xs text-muted">
                        Project Milestone
                      </span>
                    </div>

                    <h3 className="mt-3 text-2xl font-bold">
                      {step.title}
                    </h3>

                    <p className="mt-3 max-w-2xl leading-7 text-muted">
                      {step.description}
                    </p>

                    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                      {step.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-sm text-muted"
                        >
                          <CheckCircle2
                            size={17}
                            className="mt-0.5 shrink-0 text-accent"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Communication section */}
      <section className="container-shell pb-20 sm:pb-24">
        <div className="relative overflow-hidden rounded-[2rem] border border-primary/20 bg-surface-secondary p-8 sm:p-12 lg:p-14">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/15 blur-[90px]" />
          <div className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-secondary/15 blur-[100px]" />

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div>
              <span className="text-sm font-bold tracking-[0.16em] text-primary uppercase">
                Built Together
              </span>

              <h2 className="mt-4 max-w-2xl text-3xl leading-tight font-bold sm:text-4xl">
                Your Ideas Matter at Every Stage.
              </h2>

              <p className="mt-5 max-w-2xl leading-8 text-muted">
                We believe the best results come from collaboration. You stay
                informed, share feedback and remain part of the journey
                throughout the development process.
              </p>

              <div className="mt-7 flex flex-wrap gap-5 text-sm font-medium">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-accent" />
                  Clear communication
                </span>

                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-accent" />
                  Your feedback matters
                </span>

                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-accent" />
                  Transparent progress
                </span>
              </div>
            </div>

            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full brand-gradient px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-1"
            >
              <MessageCircle size={18} />
              Discuss Your Idea
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      {/* <footer className="border-t border-border">
        <div className="container-shell flex flex-col items-center justify-between gap-4 py-8 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} Thakur&apos;s Technology. All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-5 text-sm text-muted">
            <Link href="/" className="transition hover:text-primary">
              Home
            </Link>
            <Link href="/services" className="transition hover:text-primary">
              Services
            </Link>
            <Link href="/portfolio" className="transition hover:text-primary">
              Portfolio
            </Link>
            <Link href="/contact" className="transition hover:text-primary">
              Contact
            </Link>
          </div>
        </div>
      </footer> */}
      <Footer />
    </main>
  );
}
