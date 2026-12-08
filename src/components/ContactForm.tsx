"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, MessageSquare } from "lucide-react";
import { siteConfig } from "@/config/site";

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  businessObjective: string;
}

const initialForm: FormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  businessObjective: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setErrorMessage(
          data.error ||
            "Please verify all fields and try again, or contact us directly by phone."
        );
        return;
      }

      setStatus("success");
      setForm(initialForm);
    } catch {
      setStatus("error");
      setErrorMessage(
        "Unable to submit at this moment. Please call +91 96010 15102 or connect via WhatsApp."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="border border-gold/40 bg-navy p-8 text-ivory sm:p-10">
        <div className="flex items-center gap-3 text-gold">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          <span className="font-mono text-xs tracking-[0.2em] uppercase">
            Inquiry Received
          </span>
        </div>
        <h3 className="mt-4 font-serif text-3xl text-white">
          Thank You for Initiating a Strategic Conversation.
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-ivory/80 sm:text-base">
          Your business growth brief has been logged with our Ahmedabad strategy
          desk. A senior partner will review your objectives and respond within
          one business day.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="border border-gold/50 px-5 py-2.5 text-xs tracking-[0.14em] uppercase text-gold transition-colors hover:bg-gold hover:text-navy"
          >
            Submit Another Brief
          </button>
          <a
            href={siteConfig.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-white/20 px-5 py-2.5 text-xs tracking-[0.14em] uppercase text-white transition-colors hover:border-gold hover:text-gold"
          >
            <MessageSquare className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>Message on WhatsApp</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-navy/15 bg-white p-7 sm:p-10"
      noValidate={false}
    >
      <div className="border-b border-navy/10 pb-6">
        <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-gold-dark">
          Confidential Growth Brief
        </p>
        <h2 className="mt-2 font-serif text-2xl font-medium text-navy sm:text-3xl">
          Discuss Your Growth Objectives
        </h2>
      </div>

      <div className="mt-7 grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-mono text-[11px] tracking-[0.16em] uppercase text-navy/80"
          >
            Full Name <span className="text-gold-dark">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your full name"
            className="mt-2 w-full border border-navy/20 bg-ivory/40 px-4 py-3 text-sm text-navy placeholder:text-navy/40 focus:border-gold-dark focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-company"
            className="block font-mono text-[11px] tracking-[0.16em] uppercase text-navy/80"
          >
            Company / Organisation <span className="text-gold-dark">*</span>
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            required
            autoComplete="organization"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="Company name"
            className="mt-2 w-full border border-navy/20 bg-ivory/40 px-4 py-3 text-sm text-navy placeholder:text-navy/40 focus:border-gold-dark focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block font-mono text-[11px] tracking-[0.16em] uppercase text-navy/80"
          >
            Business Email <span className="text-gold-dark">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@company.com"
            className="mt-2 w-full border border-navy/20 bg-ivory/40 px-4 py-3 text-sm text-navy placeholder:text-navy/40 focus:border-gold-dark focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block font-mono text-[11px] tracking-[0.16em] uppercase text-navy/80"
          >
            Phone / Direct Number <span className="text-gold-dark">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 98XXX XXXXX"
            className="mt-2 w-full border border-navy/20 bg-ivory/40 px-4 py-3 text-sm text-navy placeholder:text-navy/40 focus:border-gold-dark focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-6">
        <label
          htmlFor="contact-objective"
          className="block font-mono text-[11px] tracking-[0.16em] uppercase text-navy/80"
        >
          Primary Business Objective <span className="text-gold-dark">*</span>
        </label>
        <textarea
          id="contact-objective"
          name="businessObjective"
          required
          rows={5}
          value={form.businessObjective}
          onChange={(e) =>
            setForm({ ...form, businessObjective: e.target.value })
          }
          placeholder="Outline your current market position, commercial priorities over the next 6–12 months, and where strategic digital growth can create the greatest leverage."
          className="mt-2 w-full border border-navy/20 bg-ivory/40 px-4 py-3 text-sm text-navy placeholder:text-navy/40 focus:border-gold-dark focus:bg-white focus:outline-none"
        />
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="mt-5 border-l-2 border-red-700 bg-red-50 px-4 py-3 text-xs text-red-900"
        >
          {errorMessage}
        </div>
      )}

      <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-navy/10 pt-6 sm:flex-row sm:items-center">
        <p className="text-xs text-navy/60">
          All enquiries are handled with strict confidentiality.
        </p>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="group inline-flex w-full items-center justify-center gap-2.5 border border-navy bg-navy px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-white transition-all duration-300 hover:border-gold hover:bg-gold hover:text-navy disabled:opacity-60 sm:w-auto"
        >
          <span>
            {status === "submitting"
              ? "Submitting Brief..."
              : "Start a Strategic Conversation"}
          </span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </form>
  );
}
