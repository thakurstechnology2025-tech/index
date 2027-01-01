import type { Metadata } from "next";
import Link from "next/link";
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
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Our Services | Website, Web App & Android Development",
  description:
    "Explore Thakur's Technology services, including website development, custom web applications, Android app development, IoT solutions, software consultancy, maintenance and technical support.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Technology Services | Thakur's Technology",
    description:
      "Professional website development, web applications, Android apps, IoT solutions and software consultancy tailored to your requirements.",
    url: "/services",
    type: "website",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Technology Services by Thakur's Technology",
  description:
    "Website development, web applications, Android development, IoT solutions, software consultancy and technical support.",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      item: {
        "@type": "Service",
        name: "Website Development",
        description:
          "We create modern, responsive and professional websites that help businesses, institutions and individuals establish a strong online presence.",
        provider: {
          "@type": "Organization",
          name: "Thakur's Technology",
          url: "https://thakurstechnology.vercel.app",
        },
        areaServed: "India",
      },
    },
    {
      "@type": "ListItem",
      position: 2,
      item: {
        "@type": "Service",
        name: "Web Application Development",
        description:
          "We develop interactive web applications tailored to your business processes, helping you manage information, automate tasks and improve productivity.",
        provider: {
          "@type": "Organization",
          name: "Thakur's Technology",
          url: "https://thakurstechnology.vercel.app",
        },
        areaServed: "India",
      },
    },
    {
      "@type": "ListItem",
      position: 3,
      item: {
        "@type": "Service",
        name: "Android Development",
        description:
          "We develop user-friendly Android applications designed to provide convenient access to your services and digital experiences.",
        provider: {
          "@type": "Organization",
          name: "Thakur's Technology",
          url: "https://thakurstechnology.vercel.app",
        },
        areaServed: "India",
      },
    },
    {
      "@type": "ListItem",
      position: 4,
      item: {
        "@type": "Service",
        name: "Smart IoT Solutions",
        description:
          "We provide technical guidance and roadmaps for integrating Internet of Things technology into homes, offices and business environments.",
        provider: {
          "@type": "Organization",
          name: "Thakur's Technology",
          url: "https://thakurstechnology.vercel.app",
        },
        areaServed: "India",
      },
    },
    {
      "@type": "ListItem",
      position: 5,
      item: {
        "@type": "Service",
        name: "Software Solutions & Consultancy",
        description:
          "We help clients understand technical possibilities, select appropriate technologies and plan software solutions around their requirements.",
        provider: {
          "@type": "Organization",
          name: "Thakur's Technology",
          url: "https://thakurstechnology.vercel.app",
        },
        areaServed: "India",
      },
    },
    {
      "@type": "ListItem",
      position: 6,
      item: {
        "@type": "Service",
        name: "Maintenance & Support",
        description:
          "We provide ongoing technical assistance to help maintain, improve and support digital products after development and deployment.",
        provider: {
          "@type": "Organization",
          name: "Thakur's Technology",
          url: "https://thakurstechnology.vercel.app",
        },
        areaServed: "India",
      },
    },
  ],
};

const services = [
  {
    number: "01",
    icon: Globe,
    title: "Website Development",
    subtitle: "Build your digital identity.",
    description:
      "We create modern, responsive and professional websites that help businesses, institutions and individuals establish a strong online presence.",
    features: [
      "Business and corporate websites",
      "Personal and portfolio websites",
      "Educational and institutional websites",
      "Landing pages and promotional websites",
      "Responsive design and SEO foundations",
    ],
    color: "text-blue-500",
    background: "from-blue-500/20 to-cyan-500/10",
  },
  {
    number: "02",
    icon: Code2,
    title: "Web Application Development",
    subtitle: "Turn complex ideas into powerful applications.",
    description:
      "We develop interactive web applications tailored to your business processes, helping you manage information, automate tasks and improve productivity.",
    features: [
      "Custom business applications",
      "Management and administration systems",
      "Student and customer portals",
      "Database-driven applications",
      "Dashboard and reporting systems",
    ],
    color: "text-violet-500",
    background: "from-violet-500/20 to-purple-500/10",
  },
  {
    number: "03",
    icon: Smartphone,
    title: "Android Development",
    subtitle: "Bring your ideas to mobile devices.",
    description:
      "We develop user-friendly Android applications designed to provide convenient access to your services and digital experiences.",
    features: [
      "Custom Android applications",
      "Business and service applications",
      "Educational applications",
      "Application UI and functionality",
      "API and backend integration",
    ],
    color: "text-emerald-500",
    background: "from-emerald-500/20 to-teal-500/10",
  },
  {
    number: "04",
    icon: Cpu,
    title: "Smart IoT Solutions",
    subtitle: "Connect devices. Create smarter environments.",
    description:
      "We provide technical guidance and roadmaps for integrating Internet of Things technology into homes, offices and business environments.",
    features: [
      "Home automation planning",
      "Office automation roadmaps",
      "Smart device integration guidance",
      "IoT project consultancy",
      "Connected technology solutions",
    ],
    color: "text-orange-500",
    background: "from-orange-500/20 to-amber-500/10",
  },
  {
    number: "05",
    icon: Lightbulb,
    title: "Software Solutions & Consultancy",
    subtitle: "Make technology work for your goals.",
    description:
      "We help clients understand technical possibilities, select appropriate technologies and plan software solutions around their requirements.",
    features: [
      "Technical consultation",
      "Software solution planning",
      "Technology selection guidance",
      "Digital transformation guidance",
      "Project planning and roadmaps",
    ],
    color: "text-pink-500",
    background: "from-pink-500/20 to-rose-500/10",
  },
  {
    number: "06",
    icon: Headset,
    title: "Maintenance & Support",
    subtitle: "Keep your technology running smoothly.",
    description:
      "We provide ongoing technical assistance to help maintain, improve and support digital products after development and deployment.",
    features: [
      "Website maintenance",
      "Technical troubleshooting",
      "Performance improvements",
      "Updates and enhancements",
      "Ongoing technical assistance",
    ],
    color: "text-indigo-500",
    background: "from-indigo-500/20 to-blue-500/10",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />

      {/* HERO */}
      <section className="relative py-24 sm:py-32">
        <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-primary/15 blur-[120px]" />
        <div className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-secondary/15 blur-[120px]" />

        <div className="container-shell relative text-center">
          <p className="mb-5 text-sm font-bold tracking-[0.2em] text-primary">
            OUR SERVICES
          </p>

          <h1 className="mx-auto max-w-4xl text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
            Technology Solutions
            <br />
            That Drive <span className="gradient-text">Your Growth.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            From establishing your online presence to developing intelligent
            digital products, we provide technology solutions built around
            your ideas and requirements.
          </p>

          <Link
            href="/contact"
            className="brand-gradient mt-9 inline-flex items-center gap-2 rounded-full px-7 py-4 font-semibold text-white shadow-xl shadow-blue-500/20 transition hover:-translate-y-1"
          >
            Discuss Your Project
            <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section-padding bg-surface/40">
        <div className="container-shell">
          <div className="mb-12">
            <p className="mb-3 text-sm font-bold tracking-[0.2em] text-primary">
              WHAT WE OFFER
            </p>

            <h2 className="text-3xl font-bold sm:text-4xl">
              Explore Our <span className="gradient-text">Expertise.</span>
            </h2>

            <p className="mt-4 max-w-2xl leading-8 text-muted">
              Every project is different. We work to understand your
              requirements and identify the right approach for your goals.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.number}
                  className="glass-surface interactive-transition rounded-3xl p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${service.background}`}
                    >
                      <Icon size={28} className={service.color} />
                    </div>

                    <span className="text-3xl font-bold text-muted-foreground/30">
                      {service.number}
                    </span>
                  </div>

                  <p className="mt-7 text-sm font-semibold text-primary">
                    {service.subtitle}
                  </p>

                  <h3 className="mt-2 text-2xl font-bold">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-muted">
                    {service.description}
                  </p>

                  <div className="mt-6 border-t border-border pt-6">
                    <p className="mb-4 text-xs font-bold tracking-[0.15em] text-muted">
                      OUR CAPABILITIES
                    </p>

                    <ul className="grid gap-3 sm:grid-cols-2">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-sm text-foreground/80"
                        >
                          <CheckCircle2
                            size={17}
                            className="mt-0.5 shrink-0 text-accent"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/contact"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                  >
                    Discuss this service
                    <ArrowRight size={17} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS INTRO */}
      <section className="section-padding">
        <div className="container-shell">
          <div className="brand-gradient overflow-hidden rounded-[2rem] px-7 py-16 text-center text-white sm:px-12">
            <p className="text-sm font-bold tracking-[0.2em] text-white/75">
              HAVE A PROJECT IN MIND?
            </p>

            <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-bold sm:text-5xl">
              Let&apos;s Find the Right Technology for Your Idea.
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-8 text-white/80">
              Share your requirements with us. We&apos;ll discuss your goals
              and explore a suitable solution together.
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-slate-950 transition hover:-translate-y-1"
            >
              Start a Conversation
              <ArrowUpRight size={19} />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      {/* <footer className="border-t border-border py-8 text-center text-sm text-muted">
        © {new Date().getFullYear()} Thakur&apos;s Technology. All rights reserved.
      </footer> */}

      <Footer />
    </main>
  );
}
