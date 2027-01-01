"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  Clock3,
  Send,
  Globe2,
} from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const contactDetails = [
  {
    icon: Mail,
    title: "Email Us",
    value: "thakurstechnology.2025@gmail.com",
    description: "Send us your project requirements.",
    href: "mailto:thakurstechnology.2025@gmail.com",
  },
  {
    icon: Phone,
    title: "Call Us",
    value: "+91 9572786630",
    description: "Talk directly with our team.",
    href: "tel:+919572786630",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "Chat with our team",
    description: "Get a quick response to your queries.",
    href: "https://wa.me/919572786630",
  },
  {
    icon: MapPin,
    title: "Our Location",
    value: "Jharsuguda, Odisha, India",
    description: "Currently operating from Jharsuguda, Odisha, India, serving clients across India.",
    href: undefined,
  },
];

const inputClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3.5 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/10";

export default function ContactPage() {

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitError, setSubmitError] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsSubmitting(true);
    setSubmitMessage("");
    setSubmitError(false);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      formType: "contact",
      name: formData.get("Name"),
      email: formData.get("Email"),
      phone: formData.get("Phone"),
      service: formData.get("Service"),
      budget: formData.get("Budget"),
      description: formData.get("Project Details"),
    };

    try {
      const response = await fetch("/api/send-enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to send your enquiry.");
      }

      setSubmitMessage("Thank you! Your enquiry has been sent successfully.");
      form.reset();
    } catch (error) {
      setSubmitError(true);
      setSubmitMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen overflow-hidden">
      <Navbar />

      {/* Hero */}
      <section className="relative grid-pattern py-20 sm:py-24">
        <div className="pointer-events-none absolute -top-20 right-0 h-80 w-80 rounded-full bg-primary/10 blur-[110px]" />

        <div className="container-shell relative">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <MessageCircle size={14} />
              Get In Touch
            </span>

            <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Let&apos;s Discuss Your{" "}
              <span className="gradient-text">Next Big Idea.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
              Have a project in mind or need expert technology guidance?
              We&apos;re here to understand your requirements and help turn
              your ideas into meaningful digital solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Contact content */}
      <section className="section-padding bg-surface/40">
        <div className="container-shell">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

            {/* Contact information */}
            <div>
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                Contact Information
              </span>

              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                We&apos;d Love to Hear From You.
              </h2>

              <p className="mt-5 leading-8 text-muted">
                Whether you need a website, a custom application, an Android
                app or technology consultancy, let&apos;s start a conversation.
              </p>

              <div className="mt-9 space-y-5">
                {contactDetails.map((item) => {
                  const Icon = item.icon;

                  const content = (
                    <div className="flex gap-4 rounded-2xl border border-border bg-surface p-5 transition hover:border-primary/40">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Icon size={22} />
                      </div>

                      <div className="min-w-0">
                        <h3 className="font-semibold">{item.title}</h3>
                        <p className="mt-1 break-words text-sm font-medium text-primary">
                          {item.value}
                        </p>
                        <p className="mt-1 text-xs leading-6 text-muted">
                          {item.description}
                        </p>
                      </div>

                      {item.href && (
                        <ArrowUpRight
                          size={17}
                          className="ml-auto shrink-0 text-muted"
                        />
                      )}
                    </div>
                  );

                  return item.href ? (
                    <a
                      key={item.title}
                      href={item.href}
                      target={
                        item.href.startsWith("https://") ? "_blank" : undefined
                      }
                      rel={
                        item.href.startsWith("https://")
                          ? "noopener noreferrer"
                          : undefined
                      }
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={item.title}>{content}</div>
                  );
                })}
              </div>

              <div className="mt-8 rounded-2xl border border-border bg-surface-secondary/60 p-6">
                <div className="flex items-center gap-3">
                  <Clock3 className="text-primary" size={21} />
                  <h3 className="font-semibold">Let&apos;s Connect</h3>
                </div>

                <p className="mt-3 text-sm leading-7 text-muted">
                  Tell us about your idea. We&apos;ll discuss your goals,
                  understand your requirements and help identify the right
                  technology approach.
                </p>
              </div>
            </div>

            {/* Contact form UI */}
            <div className="rounded-3xl border border-border bg-surface p-6 shadow-xl shadow-black/5 sm:p-9">
              <div className="mb-8">
                <span className="text-sm font-semibold text-primary">
                  SEND AN ENQUIRY
                </span>

                <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                  Tell Us About Your Project
                </h2>

                <p className="mt-3 text-sm leading-7 text-muted">
                  Share a few details so we can better understand what
                  you&apos;re looking for.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-medium"
                    >
                      Your Name *
                    </label>
                    <input
                      id="name"
                      name="Name"
                      type="text"
                      placeholder="Enter your name"
                      required
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-medium"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="Email"
                      type="email"
                      placeholder="you@example.com"
                      required
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-medium"
                    >
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      name="Phone"
                      type="tel"
                      placeholder="+91 9572786630"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="mb-2 block text-sm font-medium"
                    >
                      Service Required *
                    </label>
                    <select
                      id="service"
                      name="Service"
                      required
                      defaultValue=""
                      className={inputClass}
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      <option>Website Development</option>
                      <option>Web Application Development</option>
                      <option>Android Development</option>
                      <option>Smart IoT Solutions</option>
                      <option>Software Solutions</option>
                      <option>Technology Consultancy</option>
                      <option>Maintenance & Support</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="budget"
                    className="mb-2 block text-sm font-medium"
                  >
                    Estimated Budget
                  </label>
                  <select
                    id="budget"
                    name="Budget"
                    defaultValue=""
                    className={inputClass}
                  >
                    <option value="">Select your budget (optional)</option>
                    <option>Below ₹10,000</option>
                    <option>₹10,000 – ₹25,000</option>
                    <option>₹25,000 – ₹50,000</option>
                    <option>₹50,000 – ₹1,00,000</option>
                    <option>Above ₹1,00,000</option>
                    <option>Not decided yet</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium"
                  >
                    Project Details *
                  </label>
                  <textarea
                    id="message"
                    name="Project Details"
                    rows={5}
                    required
                    placeholder="Tell us about your idea, requirements and goals..."
                    className={`${inputClass} resize-y`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="brand-gradient flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:shadow-blue-500/30 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? "Sending Enquiry..." : "Send Enquiry"}
                  <Send size={17} />
                </button>
                {submitMessage && (
                  <p
                    role="status"
                    aria-live="polite"
                    className={`rounded-xl p-4 text-center text-sm font-medium ${
                      submitError
                        ? "border border-red-500/20 bg-red-500/10 text-red-500"
                        : "border border-green-500/20 bg-green-500/10 text-green-600"
                    }`}
                  >
                    {submitMessage}
                  </p>
                )}

                <p className="text-center text-xs leading-6 text-muted">
                  By submitting this form, you agree to be contacted regarding
                  your enquiry.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="container-shell pb-20">
        <div className="relative overflow-hidden rounded-3xl brand-gradient px-7 py-12 text-center text-white sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full border border-white/15" />
          <div className="pointer-events-none absolute -bottom-36 -left-20 h-72 w-72 rounded-full border border-white/15" />

          <div className="relative mx-auto max-w-2xl">
            <Globe2 className="mx-auto mb-5" size={34} />

            <h2 className="text-3xl font-bold sm:text-4xl">
              Ready to Build Something Great?
            </h2>

            <p className="mt-4 leading-7 text-white/80">
              Let&apos;s collaborate and create technology that makes a
              meaningful difference to your business.
            </p>

            <Link
              href="/services"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5"
            >
              Explore Our Services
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
