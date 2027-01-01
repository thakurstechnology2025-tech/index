import type { Metadata } from "next";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import {
  ArrowRight,
  Target,
  Eye,
  Handshake,
  ShieldCheck,
  Lightbulb,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Our Mission, Vision & Values",
  description:
    "Learn about Thakur's Technology, a digital solutions and technology consultancy company delivering website development, web applications, Android apps, IoT solutions and software services.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Thakur's Technology | Our Story & Vision",
    description:
      "Discover our mission, vision and values, and learn how Thakur's Technology turns ideas into meaningful digital solutions.",
    url: "/about",
    type: "website",
  },
};

const values = [
  {
    icon: ShieldCheck,
    title: "Transparency",
    description:
      "Clear communication, honest guidance and complete clarity throughout every project.",
  },
  {
    icon: Handshake,
    title: "Client Collaboration",
    description:
      "We involve our clients in important decisions and value their ideas and feedback.",
  },
  {
    icon: Lightbulb,
    title: "Practical Innovation",
    description:
      "We focus on technology that solves real problems and creates meaningful value.",
  },
  {
    icon: Users,
    title: "Long-Term Support",
    description:
      "Our relationship doesn't end at delivery. We believe in dependable ongoing support.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-primary/15 blur-[120px]" />

        <div className="container-shell relative text-center">
          <p className="mb-5 text-sm font-bold tracking-[0.2em] text-primary">
            GET TO KNOW US
          </p>

          <h1 className="mx-auto max-w-4xl text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
            Technology With a{" "}
            <span className="gradient-text">Purpose.</span>
            <br />
            Innovation With a Vision.
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            We are Thakur&apos;s Technology — a digital solutions and
            technology consultancy company focused on transforming ideas
            into meaningful digital experiences.
          </p>
        </div>
      </section>

      {/* COMPANY INTRODUCTION */}
      <section className="section-padding bg-surface/40">
        <div className="container-shell grid items-center gap-14 lg:grid-cols-2">
          <div className="glass-surface relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-[2rem] p-8">
            <div className="absolute h-64 w-64 rounded-full bg-primary/20 blur-[80px]" />

            <div className="relative text-center">
              <div className="brand-gradient mx-auto flex h-24 w-24 items-center justify-center rounded-3xl text-white shadow-xl shadow-blue-500/20">
                <Lightbulb size={45} />
              </div>

              <h2 className="mt-7 text-3xl font-bold">
                Ideas into Reality.
              </h2>

              <p className="mt-3 text-muted">
                Technology into Growth.
              </p>
            </div>
          </div>

          <div>
            <p className="mb-4 text-sm font-bold tracking-[0.2em] text-primary">
              WHO WE ARE
            </p>

            <h2 className="text-4xl font-bold leading-tight sm:text-5xl">
              Your Ideas Deserve the{" "}
              <span className="gradient-text">Right Technology.</span>
            </h2>

            <p className="mt-6 leading-8 text-muted">
              At Thakur&apos;s Technology, we believe technology should
              empower people, simplify processes and create opportunities.
              Our focus is to understand what our clients need and translate
              those requirements into reliable digital solutions.
            </p>

            <p className="mt-4 leading-8 text-muted">
              From websites and web applications to Android development,
              software solutions and IoT consultancy, we aim to provide
              practical solutions with clarity, quality and care.
            </p>

            <a
              href="/services"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-primary"
            >
              Explore our services
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="section-padding">
        <div className="container-shell">
          <div className="mb-14 text-center">
            <p className="mb-3 text-sm font-bold tracking-[0.2em] text-primary">
              OUR DIRECTION
            </p>

            <h2 className="text-4xl font-bold sm:text-5xl">
              Mission & <span className="gradient-text">Vision</span>
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <article className="glass-surface rounded-3xl p-8 sm:p-10">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Target size={29} />
              </div>

              <h3 className="text-2xl font-bold">Our Mission</h3>

              <p className="mt-5 leading-8 text-muted">
                To make technology accessible and useful by delivering
                thoughtfully designed digital solutions that meet real
                requirements, respect client expectations and create
                lasting value.
              </p>
            </article>

            <article className="glass-surface rounded-3xl p-8 sm:p-10">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
                <Eye size={29} />
              </div>

              <h3 className="text-2xl font-bold">Our Vision</h3>

              <p className="mt-5 leading-8 text-muted">
                To become a trusted technology partner for individuals,
                businesses and institutions by helping them embrace
                innovation and grow confidently in the digital world.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="section-padding bg-surface/40">
        <div className="container-shell">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-sm font-bold tracking-[0.2em] text-primary">
              WHAT DEFINES US
            </p>

            <h2 className="text-4xl font-bold sm:text-5xl">
              Values Behind Our{" "}
              <span className="gradient-text">Work.</span>
            </h2>

            <p className="mt-5 leading-8 text-muted">
              The principles that guide our decisions, relationships
              and every solution we deliver.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.title}
                  className="glass-surface interactive-transition rounded-3xl p-7"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon size={25} />
                  </div>

                  <h3 className="text-lg font-bold">{value.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-muted">
                    {value.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOUNDERS PLACEHOLDER */}
      <section className="section-padding">
        <div className="container-shell">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-sm font-bold tracking-[0.2em] text-primary">
              THE PEOPLE BEHIND THE VISION
            </p>

            <h2 className="text-4xl font-bold sm:text-5xl">
              Meet Our <span className="gradient-text">Leadership.</span>
            </h2>

            <p className="mt-5 leading-8 text-muted">
              The people working together to turn ideas into technology
              solutions.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                name: "Founder Name",
                role: "Founder & CEO",
                initials: "FN",
              },
              {
                name: "Co-Founder Name",
                role: "Co-Founder & Operations Head",
                initials: "CN",
              },
            ].map((person) => (
              <article
                key={person.role}
                className="glass-surface rounded-3xl p-8 text-center"
              >
                <div className="brand-gradient mx-auto flex h-32 w-32 items-center justify-center rounded-full text-3xl font-bold text-white shadow-xl shadow-blue-500/20">
                  {person.initials}
                </div>

                <h3 className="mt-6 text-2xl font-bold">{person.name}</h3>

                <p className="mt-2 font-medium text-primary">
                  {person.role}
                </p>

                <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-muted">
                  A short professional introduction will be added here.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <div className="container-shell">
          <div className="brand-gradient rounded-[2rem] px-7 py-16 text-center text-white sm:px-12">
            <h2 className="text-4xl font-bold sm:text-5xl">
              Let&apos;s Create Something Meaningful.
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-8 text-white/80">
              Have an idea, a challenge or a project in mind?
              We would love to hear about it.
            </p>

            <a
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-slate-950 transition hover:-translate-y-1"
            >
              Start a Conversation
              <ArrowRight size={19} />
            </a>
          </div>
        </div>
      </section>

      {/* <footer className="border-t border-border py-8 text-center text-sm text-muted">
        © {new Date().getFullYear()} Thakur&apos;s Technology. All rights reserved.
      </footer> */}

      <Footer />
    </main>
  );
}