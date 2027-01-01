
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import ThemeToggle from "@/components/theme-toggle";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Our Process", href: "/process" },
  { label: "Insights", href: "/insights" },
  { label: "Our Team", href: "/team" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-xl">
      <nav
        className="container-shell flex h-20 items-center justify-between gap-5"
        aria-label="Main navigation"
      >
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Thakur's Technology - Home"
        >
          <Image
            src="/images/logo.png"
            alt="Thakur's Technology"
            width={1536}
            height={1024}
            priority
            className="h-16 w-24 object-contain sm:w-28"
          />
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-5 xl:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-muted transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Desktop actions */}
        <div className="hidden shrink-0 items-center gap-3 xl:flex">
          <ThemeToggle />

          <Link
            href="/get-a-quote"
            className="brand-gradient flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5"
          >
            Get a Quote
            <ArrowUpRight size={17} />
          </Link>
        </div>

        {/* Mobile / tablet actions */}
        <div className="flex items-center gap-2 xl:hidden">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition hover:border-primary hover:text-primary"
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>

      {/* Mobile / tablet menu */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-background xl:hidden">
          <div className="container-shell flex max-h-[calc(100vh-80px)] flex-col overflow-y-auto py-4">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-muted transition hover:bg-surface hover:text-primary"
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/get-a-quote"
              onClick={() => setMobileMenuOpen(false)}
              className="brand-gradient mt-3 flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 font-semibold text-white"
            >
              Get a Quote
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
