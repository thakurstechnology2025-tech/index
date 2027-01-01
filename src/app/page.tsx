import type { Metadata } from "next";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  Code2,
  Smartphone,
  Cpu,
  Lightbulb,
  Headset,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Website Development & Digital Solutions",
  description:
    "Thakur's Technology delivers professional website development, web applications, Android apps, IoT solutions and software consultancy. Turn your ideas into digital reality.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Thakur's Technology | Website Development & Digital Solutions",
    description:
      "Discover modern websites, web applications, Android development and innovative technology solutions by Thakur's Technology.",
    url: "/",
    type: "website",
  },
};

const services = [
  {
    icon: Globe,
    title: "Website Development",
    description:
      "Modern, responsive websites that establish your digital presence and connect you with your audience.",
    color: "from-blue-500/20 to-cyan-500/10",
    iconColor: "text-blue-500",
  },
  {
    icon: Code2,
    title: "Web Application Development",
    description:
      "Powerful web applications designed around your business requirements and workflows.",
    color: "from-violet-500/20 to-purple-500/10",
    iconColor: "text-violet-500",
  },
  {
    icon: Smartphone,
    title: "Android Development",
    description:
      "Intuitive Android applications that bring your ideas and services to mobile users.",
    color: "from-emerald-500/20 to-teal-500/10",
    iconColor: "text-emerald-500",
  },
  {
    icon: Cpu,
    title: "IoT Solutions",
    description:
      "Technology roadmaps and intelligent connected-device solutions for homes and offices.",
    color: "from-orange-500/20 to-amber-500/10",
    iconColor: "text-orange-500",
  },
  {
    icon: Lightbulb,
    title: "Software & Consultancy",
    description:
      "Practical software solutions and technical guidance to help you make informed decisions.",
    color: "from-pink-500/20 to-rose-500/10",
    iconColor: "text-pink-500",
  },
  {
    icon: Headset,
    title: "Maintenance & Support",
    description:
      "Ongoing technical assistance to keep your digital products reliable and up to date.",
    color: "from-indigo-500/20 to-blue-500/10",
    iconColor: "text-indigo-500",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative isolate">
        <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-96 w-96 rounded-full bg-primary/15 blur-[120px]" />
        <div className="pointer-events-none absolute -right-40 top-32 -z-10 h-96 w-96 rounded-full bg-secondary/15 blur-[120px]" />

        <div className="container-shell grid min-h-[680px] items-center gap-14 py-20 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
              <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" />
              Your Partner in Digital Innovation
            </div>

            <h1 className="max-w-3xl text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl xl:text-7xl">
              Ideas into Reality.
              <br />
              Technology into{" "}
              <span className="gradient-text">Growth.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-muted sm:text-lg">
              We transform ideas into meaningful digital experiences through
              modern websites, powerful applications and intelligent
              technology solutions.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="/services"
                className="brand-gradient inline-flex items-center gap-2 rounded-full px-7 py-4 font-semibold text-white shadow-xl shadow-blue-500/20 transition hover:-translate-y-1"
              >
                Explore Our Services
                <ArrowRight size={19} />
              </a>

              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-7 py-4 font-semibold transition hover:border-primary hover:text-primary"
              >
                Start a Project
                <ArrowUpRight size={19} />
              </a>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-muted">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-accent" />
                Client-focused approach
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-primary" />
                Transparent communication
              </span>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute inset-10 rounded-full bg-primary/20 blur-[100px]" />

            <div className="glass-surface glow-blue relative rounded-[2rem] p-5 sm:p-7">
              <div className="flex items-center justify-between border-b border-border pb-5">
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] text-muted">
                    DIGITAL INNOVATION
                  </p>
                  <h2 className="mt-1 text-xl font-bold">
                    Build Beyond Limits
                  </h2>
                </div>

                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-pink-500" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 py-6">
                {services.slice(0, 4).map((service, index) => {
                  const Icon = service.icon;

                  return (
                    <div
                      key={service.title}
                      className={`rounded-2xl border border-border bg-gradient-to-br ${service.color} p-5 transition duration-300 hover:-translate-y-1`}
                    >
                      <Icon
                        size={27}
                        className={`${service.iconColor} mb-5`}
                      />
                      <p className="text-sm font-semibold leading-snug">
                        {service.title}
                      </p>
                      <p className="mt-2 text-xs text-muted">
                        0{index + 1} / SOLUTION
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold">
                      Your vision, our technology.
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      Let&apos;s create something meaningful.
                    </p>
                  </div>
                  <ArrowUpRight className="text-primary" size={24} />
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-5 hidden rounded-2xl border border-border bg-surface px-5 py-4 shadow-xl sm:block">
              <p className="text-xs text-muted">Our commitment</p>
              <p className="mt-1 font-bold text-primary">
                Quality. Clarity. Growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="section-padding bg-surface/40">
        <div className="container-shell">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-sm font-bold tracking-[0.2em] text-primary">
              WHAT WE DO
            </p>

            <h2 className="text-4xl font-bold sm:text-5xl">
              Technology Solutions for{" "}
              <span className="gradient-text">Every Ambition.</span>
            </h2>

            <p className="mt-5 leading-8 text-muted">
              From building your first website to developing intelligent
              applications, we help turn technology into a practical
              advantage.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="glass-surface interactive-transition group rounded-3xl p-7"
                >
                  <div
                    className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${service.color}`}
                  >
                    <Icon size={27} className={service.iconColor} />
                  </div>

                  <h3 className="text-xl font-bold">{service.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-muted">
                    {service.description}
                  </p>

                  <a
                    href="/services"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                  >
                    Explore service
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="section-padding">
        <div className="container-shell">
          <div className="brand-gradient relative overflow-hidden rounded-[2rem] px-7 py-16 text-center text-white sm:px-12">
            <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/20" />
            <div className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full border border-white/20" />

            <div className="relative mx-auto max-w-2xl">
              <p className="text-sm font-semibold tracking-[0.2em] text-white/75">
                HAVE AN IDEA?
              </p>

              <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
                Let&apos;s Build Something Great Together.
              </h2>

              <p className="mt-5 leading-8 text-white/80">
                Tell us what you have in mind. Let&apos;s explore how the right
                technology can help bring your vision to life.
              </p>

              <a
                href="/contact"
                className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-slate-950 transition hover:-translate-y-1"
              >
                Let&apos;s Talk About Your Project
                <ArrowUpRight size={19} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      {/* <footer className="border-t border-border py-8">
        <div className="container-shell flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-bold">
              THAKUR&apos;S <span className="gradient-text">TECHNOLOGY</span>
            </p>
            <p className="mt-1 text-xs text-muted">
              Ideas into Reality. Technology into Growth.
            </p>
          </div>

          <p className="text-sm text-muted">
            © {new Date().getFullYear()} Thakur&apos;s Technology. All rights reserved.
          </p>
        </div>
      </footer> */}
      <Footer />
    </main>
  );
}
