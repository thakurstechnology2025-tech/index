
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Our Process", href: "/process" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container-shell py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center"
              aria-label="Thakur's Technology - Home"
            >
              <Image
                src="/images/logo.png"
                alt="Thakur's Technology"
                width={1536}
                height={1024}
                className="h-20 w-32 object-contain"
              />
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-muted">
              Turning ideas into meaningful digital experiences through
              innovative technology solutions.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-4 font-bold">Quick Links</h3>

            <div className="grid grid-cols-2 gap-3">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact CTA */}
          <div>
            <h3 className="mb-4 font-bold">Have a Project in Mind?</h3>

            <p className="text-sm leading-7 text-muted">
              Let&apos;s discuss your ideas and explore how technology can
              help your business grow.
            </p>

            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 font-semibold text-primary transition-colors hover:text-secondary"
            >
              Get in Touch
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-border pt-6 text-center">
          <p className="text-xs text-muted sm:text-sm">
            © 2027 Thakur&apos;s Technology. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
