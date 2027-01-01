
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Lightbulb,
  Users,
  Target,
  Rocket,
} from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Our Team | Meet the Leadership of Thakur's Technology",
  description:
    "Meet Shivam Kumar Thakur, Founder and CEO, and Namrita Verma, Co-Founder of Thakur's Technology. Discover the expertise and vision behind our technology solutions.",
  alternates: {
    canonical: "/team",
  },
  openGraph: {
    title: "Meet Our Leadership Team | Thakur's Technology",
    description:
      "Get to know the founders and leadership behind Thakur's Technology and their commitment to meaningful digital innovation.",
    url: "/team",
    type: "website",
  },
};

const teamMembers = [
  {
    name: "Shivam Kumar Thakur",
    role: "Founder & CEO | Lead Developer",
    image: "/images/shivam.jpg",
    imageAlt: "Shivam Kumar Thakur, Founder and CEO of Thakur's Technology",
    description:
      "Shivam Kumar Thakur is the Founder and CEO of Thakur's Technology, with a strong interest in software development, emerging technologies, and digital innovation. He specializes in developing modern web solutions, applications, and technology-driven systems that solve real-world problems. With a vision of making technology accessible and impactful, he leads the company's technical development, innovation, and strategic direction.",
    expertise: [
      "Full-Stack Web Development",
      "Python Programming",
      "C / C++ Programming",
      "JavaScript",
      "Linux & Networking",
      "Cybersecurity & Network Security",
      "AI & Automation",
      "Cloud Technologies",
      "Software Development",
    ],
    gradient: "from-blue-500/25 via-indigo-500/15 to-cyan-500/10",
    category: "Technical Leadership",
  },
  {
    name: "Namrita Verma",
    role: "Co-Founder | Research & Strategic Advisor",
    image: "/images/Nishu.png",
    imageAlt: "Namrita Verma, Co-Founder of Thakur's Technology",
    description:
      "Namrita Verma is the Co-Founder of Thakur's Technology, bringing an academic and research-oriented perspective to the company's vision. With a postgraduate background in Biochemistry and an undergraduate foundation in Zoology, she has developed strong analytical, research, and problem-solving abilities. She contributes to strategic planning, research-based insights, and the company's broader vision of developing meaningful technology-driven solutions.",
    expertise: [
      "Biochemistry",
      "Biological Research",
      "Scientific Analysis",
      "Research & Documentation",
      "Critical Thinking",
      "Problem-Solving",
      "Strategic Planning",
      "Academic Research",
    ],
    gradient: "from-purple-500/25 via-pink-500/15 to-violet-500/10",
    category: "Research & Strategy",
  },
];

const principles = [
  {
    icon: Target,
    title: "Shared Vision",
    description:
      "Working together towards a clear vision of quality, innovation and customer satisfaction.",
  },
  {
    icon: Users,
    title: "Client Collaboration",
    description:
      "Keeping clients involved throughout the journey, from the first discussion to final delivery.",
  },
  {
    icon: Lightbulb,
    title: "Creative Thinking",
    description:
      "Exploring practical ideas and selecting technology that solves real problems.",
  },
  {
    icon: Rocket,
    title: "Continuous Growth",
    description:
      "Learning, improving and adapting to deliver better technology experiences.",
  },
];

export default function TeamPage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Navbar />

      {/* Hero */}
      <section className="relative grid-pattern py-20 sm:py-28">
        <div className="pointer-events-none absolute -left-20 top-0 h-80 w-80 rounded-full bg-primary/10 blur-[110px]" />

        <div className="container-shell relative">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <Users size={15} />
              Meet Our Team
            </span>

            <h1 className="mt-7 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              The People Behind{" "}
              <span className="gradient-text">The Technology.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
              Meet the people driving our vision, technical innovation,
              research and commitment to creating meaningful digital solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Team members */}
      <section className="section-padding bg-surface/40">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Our Leadership
            </span>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Meet Our Leadership Team
            </h2>

            <p className="mt-4 leading-7 text-muted">
              Combining technical expertise, research-oriented thinking and
              strategic direction to build meaningful technology solutions.
            </p>
          </div>

          <div className="mx-auto mt-14 grid max-w-5xl items-start gap-8 md:grid-cols-2">
            {teamMembers.map((member) => (
              <article
                key={member.name}
                className="group overflow-hidden rounded-3xl border border-border bg-surface transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
              >
                {/* Team member photograph */}
                <div
                  className={`relative aspect-square w-full overflow-hidden bg-gradient-to-br ${member.gradient}`}
                >
                  <div className="absolute inset-0 grid-pattern opacity-40" />

                  <Image
                    src={member.image}
                    alt={member.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 450px"
                    className="relative z-10 object-contain object-center transition duration-500 group-hover:scale-105"
                  />

                  <span className="absolute bottom-5 left-5 z-20 rounded-full border border-border/50 bg-background/85 px-4 py-2 text-xs font-semibold backdrop-blur-lg">
                    {member.category}
                  </span>
                </div>

                <div className="p-7">
                  <h3 className="text-2xl font-bold">
                    {member.name}
                  </h3>

                  <p className="mt-2 text-sm font-semibold text-primary">
                    {member.role}
                  </p>

                  <p className="mt-5 text-sm leading-7 text-muted">
                    {member.description}
                  </p>

                  <div className="mt-6 border-t border-border pt-5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-muted">
                      Areas of Expertise
                    </h4>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {member.expertise.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-border bg-surface-secondary px-3 py-2 text-xs font-medium text-muted"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Working principles */}
      <section className="section-padding">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              How We Work
            </span>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              One Team. One Vision.
            </h2>

            <p className="mt-4 leading-7 text-muted">
              Our approach is built around collaboration, responsibility and
              a shared commitment to delivering value.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border bg-surface p-6 transition hover:-translate-y-1 hover:border-primary/40"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold">{item.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-muted">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-shell pb-20">
        <div className="relative overflow-hidden rounded-3xl brand-gradient px-7 py-14 text-center text-white sm:px-12">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/15" />
          <div className="pointer-events-none absolute -bottom-28 -left-16 h-64 w-64 rounded-full border border-white/15" />

          <div className="relative mx-auto max-w-2xl">
            <Code2 size={34} className="mx-auto mb-5" />

            <h2 className="text-3xl font-bold sm:text-4xl">
              Let&apos;s Build Something Together.
            </h2>

            <p className="mt-4 leading-7 text-white/80">
              Have an idea or a technology challenge? Our team is ready to
              listen, collaborate and help you move forward.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5"
            >
              Contact Our Team
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
