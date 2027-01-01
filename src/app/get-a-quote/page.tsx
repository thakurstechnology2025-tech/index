"use client";

import { useState } from "react";
import Link from "next/link";
import {

  ArrowUpRight,
  FileText,
  Send,
  
  Clock3,
  ShieldCheck,
  Lightbulb,
} from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const inputClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3.5 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/10";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Transparent Discussion",
    description:
      "We aim to understand your requirements and discuss the project clearly.",
  },
  {
    icon: Lightbulb,
    title: "Practical Solutions",
    description:
      "We explore suitable technologies based on your objectives and needs.",
  },
  {
    icon: Clock3,
    title: "Clear Expectations",
    description:
      "We discuss scope, estimated timelines and project milestones.",
  },
];

export default function GetAQuotePage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitError, setSubmitError] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsSubmitting(true);
    setSubmitMessage("");
    setSubmitError(false);

    const payload = {
      formType: "quote",
      name: formData.get("Full Name"),
      email: formData.get("Email"),
      phone: formData.get("Phone"),
      service: formData.get("Service"),
      budget: formData.get("Budget"),
      projectName: formData.get("Project Name"),
      description: formData.get("Project Description"),
      timeline: formData.get("Timeline"),
      additionalInfo: formData.get("Additional Information"),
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
        throw new Error(result.error || "Unable to submit your quote request.");
      }

      setSubmitMessage(
        "Thank you! Your project quotation request has been submitted successfully."
      );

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
        <div className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-primary/10 blur-[110px]" />

        <div className="container-shell relative">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <FileText size={15} />
              Project Enquiry
            </span>

            <h1 className="mt-7 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Let&apos;s Plan Your{" "}
              <span className="gradient-text">Next Project.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
              Tell us about your idea, requirements and expectations. We&apos;ll
              review the information and discuss a suitable solution for your
              project.
            </p>
          </div>
        </div>
      </section>

      {/* Form and information */}
      <section className="section-padding bg-surface/40">
        <div className="container-shell">
          <div className="grid items-start gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">

            {/* Information */}
            <div>
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                Start a Collaboration
              </span>

              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                Every Great Project Starts With an Idea.
              </h2>

              <p className="mt-5 leading-8 text-muted">
                Whether you are planning a business website, custom software,
                mobile application or smart IoT solution, share your
                requirements with us.
              </p>

              <div className="mt-9 space-y-5">
                {benefits.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="flex gap-4 rounded-2xl border border-border bg-surface p-5"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Icon size={23} />
                      </div>

                      <div>
                        <h3 className="font-semibold">{item.title}</h3>
                        <p className="mt-2 text-sm leading-7 text-muted">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 rounded-2xl border border-primary/20 bg-primary/5 p-6">
                <h3 className="font-semibold">Not sure what you need?</h3>

                <p className="mt-2 text-sm leading-7 text-muted">
                  No problem. Describe your idea in simple words and we can
                  help you explore the right technology approach.
                </p>

                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-secondary"
                >
                  Contact us directly
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>

            {/* Quote form */}
            <div className="rounded-3xl border border-border bg-surface p-6 shadow-xl shadow-black/5 sm:p-9">
              <div className="mb-8">
                <span className="text-sm font-semibold text-primary">
                  REQUEST A QUOTATION
                </span>

                <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                  Project Information
                </h2>

                <p className="mt-3 text-sm leading-7 text-muted">
                  Please provide as much information as possible so we can
                  better understand your project.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal details */}
                <div>
                  <h3 className="mb-4 border-b border-border pb-3 text-sm font-bold uppercase tracking-wider">
                    01. Your Information
                  </h3>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="mb-2 block text-sm font-medium"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        name="Full Name"
                        type="text"
                        placeholder="Your full name"
                        required
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="company"
                        className="mb-2 block text-sm font-medium"
                      >
                        Company / Organisation
                      </label>
                      <input
                        id="company"
                        name="Company"
                        type="text"
                        placeholder="Business or organisation name"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="quoteEmail"
                        className="mb-2 block text-sm font-medium"
                      >
                        Email Address *
                      </label>
                      <input
                        id="quoteEmail"
                        name="Email"
                        type="email"
                        placeholder="you@example.com"
                        required
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="quotePhone"
                        className="mb-2 block text-sm font-medium"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="quotePhone"
                        name="Phone"
                        type="tel"
                        placeholder="+91 XXXXX XXXXX"
                        required
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>

                {/* Project details */}
                <div>
                  <h3 className="mb-4 border-b border-border pb-3 text-sm font-bold uppercase tracking-wider">
                    02. Project Requirements
                  </h3>

                  <div className="space-y-5">
                    <div>
                      <label
                        htmlFor="projectName"
                        className="mb-2 block text-sm font-medium"
                      >
                        Project Name
                      </label>
                      <input
                        id="projectName"
                        name="Project Name"
                        type="text"
                        placeholder="Give your project a name"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="quoteService"
                        className="mb-2 block text-sm font-medium"
                      >
                        Service Required *
                      </label>
                      <select
                        id="quoteService"
                        name="Service"
                        defaultValue=""
                        required
                        className={inputClass}
                      >
                        <option value="" disabled>
                          Select your required service
                        </option>
                        <option>Website Development</option>
                        <option>Web Application Development</option>
                        <option>Android Development</option>
                        <option>Smart IoT Solutions</option>
                        <option>Software Solutions</option>
                        <option>Technology Consultancy</option>
                        <option>Maintenance & Support</option>
                        <option>Multiple Services</option>
                        <option>Not Sure Yet</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="projectDescription"
                        className="mb-2 block text-sm font-medium"
                      >
                        Describe Your Project *
                      </label>
                      <textarea
                        id="projectDescription"
                        name="Project Description"
                        rows={5}
                        required
                        placeholder="Explain your idea, objectives, required features and expectations..."
                        className={`${inputClass} resize-y`}
                      />
                    </div>
                  </div>
                </div>

                {/* Budget and timeline */}
                <div>
                  <h3 className="mb-4 border-b border-border pb-3 text-sm font-bold uppercase tracking-wider">
                    03. Budget & Timeline
                  </h3>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="quoteBudget"
                        className="mb-2 block text-sm font-medium"
                      >
                        Estimated Budget
                      </label>
                      <select
                        id="quoteBudget"
                        name="Budget"
                        defaultValue=""
                        className={inputClass}
                      >
                        <option value="">Select budget range</option>
                        <option>Below ₹10,000</option>
                        <option>₹10,000 – ₹25,000</option>
                        <option>₹25,000 – ₹50,000</option>
                        <option>₹50,000 – ₹1,00,000</option>
                        <option>₹1,00,000 – ₹2,50,000</option>
                        <option>Above ₹2,50,000</option>
                        <option>Not decided yet</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="timeline"
                        className="mb-2 block text-sm font-medium"
                      >
                        Expected Timeline
                      </label>
                      <select
                        id="timeline"
                        name="Timeline"
                        defaultValue=""
                        className={inputClass}
                      >
                        <option value="">Select expected timeline</option>
                        <option>As soon as possible</option>
                        <option>Within 2–4 weeks</option>
                        <option>Within 1–2 months</option>
                        <option>Within 3–6 months</option>
                        <option>Flexible</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Additional details */}
                <div>
                  <h3 className="mb-4 border-b border-border pb-3 text-sm font-bold uppercase tracking-wider">
                    04. Additional Information
                  </h3>

                  <div>
                    <label
                      htmlFor="additionalInfo"
                      className="mb-2 block text-sm font-medium"
                    >
                      Anything Else We Should Know?
                    </label>
                    <textarea
                      id="additionalInfo"
                      name="Additional Information"
                      rows={4}
                      placeholder="Share reference websites, special requirements or other details..."
                      className={`${inputClass} resize-y`}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="brand-gradient flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:shadow-blue-500/30 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? "Submitting Request..." : "Submit Quote Request"}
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
                  Your project information will be used to discuss your
                  enquiry and potential collaboration.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
