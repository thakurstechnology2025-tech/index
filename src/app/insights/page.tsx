import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Code2,
  Cpu,
  Globe2,
  Lightbulb,
  Smartphone,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Technology Insights | Digital Trends, Tips & Guides",
  description:
    "Explore technology insights from Thakur's Technology, including website development, web applications, Android development, IoT solutions, software and digital innovation.",
  alternates: {
    canonical: "/insights",
  },
  openGraph: {
    title: "Technology Insights & Resources | Thakur's Technology",
    description:
      "Discover useful technology guides, development insights and digital innovation resources from Thakur's Technology.",
    url: "/insights",
    type: "website",
  },
};

const articles = [
  {
    category: "Website Development",
    title: "Why Every Modern Business Needs a Professional Website",
    description:
      "Explore how a professional website can strengthen your brand identity, build trust and help your business reach more customers.",
    date: "Coming Soon",
    readTime: "5 min read",
    icon: Globe2,
    color: "from-blue-500/20 to-cyan-500/10",
    iconColor: "text-blue-500",
    number: "01",
  },
  {
    category: "Web Applications",
    title: "Web Applications: Transforming the Way Businesses Operate",
    description:
      "Understand how custom web applications can simplify workflows, improve productivity and support business growth.",
    date: "Coming Soon",
    readTime: "7 min read",
    icon: Code2,
    color: "from-violet-500/20 to-purple-500/10",
    iconColor: "text-violet-500",
    number: "02",
  },
  {
    category: "Android Development",
    title: "The Role of Android Applications in Modern Business",
    description:
      "Discover how mobile applications can create better customer experiences and make services accessible anywhere.",
    date: "Coming Soon",
    readTime: "6 min read",
    icon: Smartphone,
    color: "from-green-500/20 to-emerald-500/10",
    iconColor: "text-green-500",
    number: "03",
  },
  {
    category: "Internet of Things",
    title: "Getting Started with Smart IoT Solutions",
    description:
      "Learn how connected devices, sensors and automation can make homes and workplaces smarter and more efficient.",
    date: "Coming Soon",
    readTime: "8 min read",
    icon: Cpu,
    color: "from-cyan-500/20 to-teal-500/10",
    iconColor: "text-cyan-500",
    number: "04",
  },
  {
    category: "Technology Insights",
    title: "Choosing the Right Technology for Your Business Idea",
    description:
      "A practical introduction to evaluating technology options based on your objectives, users and long-term needs.",
    date: "Coming Soon",
    readTime: "6 min read",
    icon: Lightbulb,
    color: "from-orange-500/20 to-amber-500/10",
    iconColor: "text-orange-500",
    number: "05",
  },
  {
    category: "Business Growth",
    title: "How Digital Transformation Can Support Business Growth",
    description:
      "Explore practical ways businesses can use digital tools to improve operations and build stronger customer relationships.",
    date: "Coming Soon",
    readTime: "7 min read",
    icon: Sparkles,
    color: "from-pink-500/20 to-rose-500/10",
    iconColor: "text-pink-500",
    number: "06",
  },
];

const categories = [
  "All Insights",
  "Website Development",
  "Web Applications",
  "Android Development",
  "Internet of Things",
  "Technology Insights",
  "Business Growth",
];

export default function InsightsPage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Navbar />

      {/* Hero */}
      <section className="relative grid-pattern py-20 sm:py-28">
        <div className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-secondary/10 blur-[110px]" />

        <div className="container-shell relative">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <BookOpen size={15} />
              Knowledge & Ideas
            </span>

            <h1 className="mt-7 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Explore Our{" "}
              <span className="gradient-text">Technology Insights.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
              Discover ideas, practical guides and technology insights that
              help you understand the digital world and make smarter
              technology decisions.
            </p>
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="section-padding bg-surface/40">
        <div className="container-shell">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                Our Knowledge Hub
              </span>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                Latest Insights & Articles
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
                Explore topics covering development, innovation and practical
                technology solutions.
              </p>
            </div>

            <span className="text-sm text-muted">
              {articles.length} topics to explore
            </span>
          </div>

          {/* Category labels */}
          <div className="mt-9 flex flex-wrap gap-2">
            {categories.map((category, index) => (
              <span
                key={category}
                className={`rounded-full border px-4 py-2 text-xs font-medium ${
                  index === 0
                    ? "border-primary bg-primary text-white"
                    : "border-border bg-surface text-muted"
                }`}
              >
                {category}
              </span>
            ))}
          </div>

          {/* Article cards */}
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => {
              const Icon = article.icon;

              return (
                <article
                  key={article.number}
                  className="group overflow-hidden rounded-3xl border border-border bg-surface transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
                >
                  <div
                    className={`relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br ${article.color}`}
                  >
                    <span className="absolute right-5 top-4 text-5xl font-bold text-foreground/5">
                      {article.number}
                    </span>

                    <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-white/20 bg-white/10 shadow-xl backdrop-blur-xl transition duration-300 group-hover:scale-110">
                      <Icon size={38} className={article.iconColor} />
                    </div>

                    <span className="absolute bottom-4 left-5 rounded-full border border-border/50 bg-background/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider backdrop-blur-md">
                      {article.category}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-4 text-xs text-muted">
                      <span className="flex items-center gap-1.5">
                        <CalendarDays size={14} />
                        {article.date}
                      </span>
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="mt-5 text-xl font-bold leading-snug transition group-hover:text-primary">
                      {article.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-muted">
                      {article.description}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
                      <span className="text-xs font-medium text-muted">
                        Thakur&apos;s Technology
                      </span>

                      <span className="flex items-center gap-1.5 text-sm font-semibold text-primary">
                        Coming Soon
                        <ArrowUpRight size={16} />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="container-shell py-20">
        <div className="relative overflow-hidden rounded-3xl brand-gradient px-7 py-14 text-center text-white sm:px-12">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/15" />
          <div className="pointer-events-none absolute -bottom-28 -left-16 h-64 w-64 rounded-full border border-white/15" />

          <div className="relative mx-auto max-w-2xl">
            <Sparkles size={34} className="mx-auto mb-5" />

            <h2 className="text-3xl font-bold sm:text-4xl">
              Have a Technology Question?
            </h2>

            <p className="mt-4 leading-7 text-white/80">
              We would love to understand your ideas and help you explore
              the right technology solutions for your needs.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5"
            >
              Talk to Our Team
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      {/* <footer className="border-t border-border py-8">
        <div className="container-shell flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} Thakur&apos;s Technology. All rights
            reserved.
          </p>

          <Link
            href="/"
            className="text-sm font-medium text-primary transition hover:text-secondary"
          >
            Back to Home
          </Link>
        </div>
      </footer> */}
      <Footer />
    </main>
  );
}
