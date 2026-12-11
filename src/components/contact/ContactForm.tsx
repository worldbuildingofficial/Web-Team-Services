"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { SERVICE_FORM_OPTIONS } from "@/lib/services";
import { contactEnquirySchema } from "@/lib/validation";
import { buildWhatsAppUrl } from "@/lib/company";

type FormFields = {
  fullName: string;
  phone: string;
  email: string;
  company: string;
  service: (typeof SERVICE_FORM_OPTIONS)[number];
  budget: string;
  description: string;
  website: string; // honeypot
};

const INITIAL_FIELDS: FormFields = {
  fullName: "",
  phone: "",
  email: "",
  company: "",
  service: "Software Development",
  budget: "",
  description: "",
  website: "",
};

export function ContactForm() {
  const searchParams = useSearchParams();
  const [fields, setFields] = useState<FormFields>(() => {
    const serviceParam = searchParams.get("service");
    const matched = serviceParam
      ? SERVICE_FORM_OPTIONS.find(
          (opt) => opt.toLowerCase() === serviceParam.toLowerCase()
        )
      : undefined;
    return {
      ...INITIAL_FIELDS,
      service: matched ?? INITIAL_FIELDS.service,
    };
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    message?: string;
    enquiryId?: string;
  }>({ type: "idle" });

  const formStartedAtRef = useRef<number>(0);

  useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: "idle" });

    const payload = {
      ...fields,
      formStartedAt: formStartedAtRef.current,
    };

    const parsed = contactEnquirySchema.safeParse(payload);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      setErrors(fieldErrors);
      setStatus({
        type: "error",
        message: "Please check the required fields highlighted below.",
      });
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.ok) {
        if (result?.fieldErrors) {
          setErrors(result.fieldErrors);
        }
        setStatus({
          type: "error",
          message:
            result?.error ||
            "Unable to submit your enquiry right now. Please try WhatsApp instead.",
        });
        return;
      }

      setStatus({
        type: "success",
        message:
          result.message ||
          "Thank you. Your project enquiry has been received.",
        enquiryId: result.id,
      });
      setFields(INITIAL_FIELDS);
      formStartedAtRef.current = Date.now();
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error while sending your enquiry. Please check your connection or message us on WhatsApp.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const fallbackWhatsappHref = buildWhatsAppUrl(
    `Hello WEB TEAM SERVICES, my name is ${fields.fullName || "[Name]"}. I am interested in ${fields.service}. ${
      fields.description ? `Project details: ${fields.description}` : ""
    }`
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot Anti-Spam Field (visually hidden) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={fields.website}
          onChange={handleChange}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* 1. Full Name */}
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#101B35] mb-2"
          >
            Full Name <span className="text-[#3978DB]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={fields.fullName}
            onChange={handleChange}
            placeholder="Your full name"
            className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#101B35] placeholder:text-[#697791]/70 focus:outline-none focus:ring-2 focus:ring-[#3978DB]/25 transition-colors ${
              errors.fullName
                ? "border-red-500 focus:border-red-500"
                : "border-[#DCE4F2] focus:border-[#3978DB]"
            }`}
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-red-600">{errors.fullName}</p>
          )}
        </div>

        {/* 2. Phone Number */}
        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#101B35] mb-2"
          >
            Phone Number <span className="text-[#3978DB]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={fields.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#101B35] placeholder:text-[#697791]/70 focus:outline-none focus:ring-2 focus:ring-[#3978DB]/25 transition-colors ${
              errors.phone
                ? "border-red-500 focus:border-red-500"
                : "border-[#DCE4F2] focus:border-[#3978DB]"
            }`}
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-red-600">{errors.phone}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* 3. Email Address */}
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#101B35] mb-2"
          >
            Email Address <span className="text-[#3978DB]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={fields.email}
            onChange={handleChange}
            placeholder="name@company.com"
            className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#101B35] placeholder:text-[#697791]/70 focus:outline-none focus:ring-2 focus:ring-[#3978DB]/25 transition-colors ${
              errors.email
                ? "border-red-500 focus:border-red-500"
                : "border-[#DCE4F2] focus:border-[#3978DB]"
            }`}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
          )}
        </div>

        {/* 4. Company Name (Optional) */}
        <div>
          <label
            htmlFor="company"
            className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#101B35] mb-2"
          >
            Company Name <span className="text-[#697791] font-normal">(Optional)</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            value={fields.company}
            onChange={handleChange}
            placeholder="Your business or organization"
            className="w-full rounded-xl border border-[#DCE4F2] bg-white px-4 py-3 text-sm text-[#101B35] placeholder:text-[#697791]/70 focus:border-[#3978DB] focus:outline-none focus:ring-2 focus:ring-[#3978DB]/25 transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* 5. Select Required Service */}
        <div>
          <label
            htmlFor="service"
            className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#101B35] mb-2"
          >
            Select Required Service <span className="text-[#3978DB]">*</span>
          </label>
          <select
            id="service"
            name="service"
            required
            value={fields.service}
            onChange={handleChange}
            className="w-full rounded-xl border border-[#DCE4F2] bg-white px-4 py-3 text-sm text-[#101B35] focus:border-[#3978DB] focus:outline-none focus:ring-2 focus:ring-[#3978DB]/25 transition-colors"
          >
            {SERVICE_FORM_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.service && (
            <p className="mt-1.5 text-xs text-red-600">{errors.service}</p>
          )}
        </div>

        {/* 6. Project Budget (Optional) */}
        <div>
          <label
            htmlFor="budget"
            className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#101B35] mb-2"
          >
            Project Budget <span className="text-[#697791] font-normal">(Optional)</span>
          </label>
          <input
            id="budget"
            name="budget"
            type="text"
            value={fields.budget}
            onChange={handleChange}
            placeholder="e.g. ₹25,000 – ₹1,00,000 / Flexible"
            className="w-full rounded-xl border border-[#DCE4F2] bg-white px-4 py-3 text-sm text-[#101B35] placeholder:text-[#697791]/70 focus:border-[#3978DB] focus:outline-none focus:ring-2 focus:ring-[#3978DB]/25 transition-colors"
          />
        </div>
      </div>

      {/* 7. Project Description */}
      <div>
        <label
          htmlFor="description"
          className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#101B35] mb-2"
        >
          Project Description <span className="text-[#3978DB]">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={5}
          required
          value={fields.description}
          onChange={handleChange}
          placeholder="Describe your project goals, features, timeline, or business requirements..."
          className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#101B35] placeholder:text-[#697791]/70 focus:outline-none focus:ring-2 focus:ring-[#3978DB]/25 transition-colors ${
            errors.description
              ? "border-red-500 focus:border-red-500"
              : "border-[#DCE4F2] focus:border-[#3978DB]"
          }`}
        />
        {errors.description && (
          <p className="mt-1.5 text-xs text-red-600">{errors.description}</p>
        )}
      </div>

      {/* Status Notification */}
      {status.type === "success" && (
        <div
          role="status"
          className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 flex items-start gap-3 text-emerald-900"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div className="text-sm space-y-1">
            <p className="font-semibold">{status.message}</p>
            {status.enquiryId && (
              <p className="text-xs text-emerald-700">
                Reference ID: <span className="font-mono font-bold">{status.enquiryId}</span>
              </p>
            )}
          </div>
        </div>
      )}

      {status.type === "error" && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 space-y-3 text-red-900"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <p className="text-sm font-medium">{status.message}</p>
          </div>
          <a
            href={fallbackWhatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#101B35] px-4 py-2 text-xs font-semibold text-white hover:bg-[#3978DB] transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Send Details via WhatsApp</span>
          </a>
        </div>
      )}

      {/* Submit Button + Security Note */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#3978DB] px-7 py-4 text-xs sm:text-sm font-semibold tracking-[0.08em] uppercase text-white shadow-md shadow-[#3978DB]/25 transition-all hover:bg-[#2C64BF] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>Sending Enquiry...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>SEND PROJECT ENQUIRY</span>
            </>
          )}
        </button>

        <div className="inline-flex items-center gap-2 text-xs text-[#697791]">
          <ShieldCheck className="w-4 h-4 text-[#3978DB]" aria-hidden="true" />
          <span>Protected form · Direct team review</span>
        </div>
      </div>
    </form>
  );
}
