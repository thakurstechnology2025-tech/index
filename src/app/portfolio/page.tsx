
"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import {
  ArrowUpRight,
  ExternalLink,
  Globe,
  Code2,
  Smartphone,
  Layers3,
} from "lucide-react";

const categories = [
  "All Projects",
  "Websites",
  "Web Applications",
  "Android Apps",
];

const projects = [
  {
    id: 1,
    name: "Project Showcase 01",
    category: "Websites",
    description:
      "A professional website designed to establish a strong online presence and communicate a brand's identity.",
    technologies: ["Next.js", "Tailwind CSS"],
    icon: Globe,
    color: "from-blue-500/30 to-cyan-500/10",
    iconColor: "text-blue-500",
  },
  {
    id: 2,
    name: "Project Showcase 02",
    category: "Web Applications",
    description:
      "A custom web application concept focused on streamlined workflows and convenient information management.",
    technologies: ["React", "TypeScript"],
    icon: Code2,
    color: "from-violet-500/30 to-purple-500/10",
    iconColor: "text-violet-500",
  },
  {
    id: 3,
    name: "Project Showcase 03",
    category: "Android Apps",
    description:
      "A mobile application concept designed to provide an intuitive and accessible user experience.",
    technologies: ["Android", "Kotlin"],
    icon: Smartphone,
    color: "from-emerald-500/30 to-teal-500/10",
    iconColor: "text-emerald-500",
  },
];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("All Projects");

  const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <Navbar />

      {/* HERO */}
      <section className="relative py-24 sm:py-32">
        <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-primary/15 blur-[120px]" />

        <div className="container-shell relative text-center">
          <p className="mb-5 text-sm font-bold tracking-[0.2em] text-primary">
            OUR PORTFOLIO
          </p>

          <h1 className="mx-auto max-w-4xl text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
            Ideas Transformed
            <br />
            Into <span className="gradient-text">Digital Reality.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            Explore our work and discover how technology, creativity and
            thoughtful development come together to create digital solutions.
          </p>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section-padding bg-surface/40">
        <div className="container-shell">
          <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mb-3 text-sm font-bold tracking-[0.2em] text-primary">
                SELECTED WORK
              </p>

              <h2 className="text-3xl font-bold sm:text-4xl">
                Explore Our <span className="gradient-text">Projects.</span>
              </h2>
            </div>

            <p className="max-w-lg text-sm leading-7 text-muted">
              Our project gallery will showcase real work completed by
              Thakur&apos;s Technology.
            </p>
          </div>

          {/* CATEGORY FILTER */}
          <div className="mb-10 flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                  activeCategory === category
                    ? "brand-gradient border-transparent text-white"
                    : "border-border bg-surface text-muted hover:border-primary hover:text-primary"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* PROJECT CARDS */}
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => {
              const Icon = project.icon;

              return (
                <article
                  key={project.id}
                  className="glass-surface interactive-transition group overflow-hidden rounded-3xl"
                >
                  <div
                    className={`relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-gradient-to-br ${project.color}`}
                  >
                    <div className="absolute inset-0 grid-pattern opacity-40" />

                    <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-white/20 bg-white/10 shadow-2xl backdrop-blur-xl">
                      <Icon
                        size={45}
                        className={project.iconColor}
                      />
                    </div>

                    <span className="absolute left-5 top-5 rounded-full border border-border bg-background/80 px-3 py-1.5 text-xs font-semibold backdrop-blur-md">
                      {project.category}
                    </span>

                    <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur-md">
                      <Layers3 size={19} />
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold">{project.name}</h3>

                    <p className="mt-3 text-sm leading-7 text-muted">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-lg border border-border bg-surface-secondary px-3 py-1.5 text-xs font-medium text-muted"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 border-t border-border pt-5">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                        Project details coming soon
                        <ExternalLink size={16} />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-shell">
          <div className="brand-gradient rounded-[2rem] px-7 py-16 text-center text-white sm:px-12">
            <p className="text-sm font-bold tracking-[0.2em] text-white/75">
              YOUR PROJECT COULD BE NEXT
            </p>

            <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-bold sm:text-5xl">
              Have an Idea You Want to Bring to Life?
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-8 text-white/80">
              Let&apos;s discuss your requirements and explore the possibilities
              together.
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-slate-950 transition hover:-translate-y-1"
            >
              Start Your Project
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
