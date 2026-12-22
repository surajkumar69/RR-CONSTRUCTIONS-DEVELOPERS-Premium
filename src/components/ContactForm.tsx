"use client";

import React, { useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import { buildWhatsAppEnquiryUrl, SITE } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface SubmittedData {
  name: string;
  phone: string;
  service: string;
  location: string;
  message: string;
}

export function ContactForm() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const announcerRef = useRef<HTMLDivElement | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync ARIA invalid/describedby with :user-invalid (Modern Web Guidance)
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const supportsUserInvalid = CSS.supports("selector(:user-invalid)");
    const dirtyState = new WeakMap<
      Element,
      { hasInteracted: boolean; hasBlurred: boolean }
    >();
    const flagged = new WeakSet<Element>();
    const announced = new WeakSet<Element>();
    let announceTimer: ReturnType<typeof setTimeout> | undefined;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const announceError = (el: HTMLElement) => {
      const errorId = el.dataset.error;
      if (!errorId || !announcerRef.current) return;
      const errorEl = document.getElementById(errorId);
      if (!errorEl) return;
      const label =
        el instanceof HTMLInputElement ||
        el instanceof HTMLSelectElement ||
        el instanceof HTMLTextAreaElement
          ? el.labels?.[0]?.textContent?.trim()
          : "";
      clearTimeout(announceTimer);
      announcerRef.current.textContent = "";
      announceTimer = setTimeout(() => {
        if (announcerRef.current) {
          announcerRef.current.textContent = `${label ? `${label}: ` : ""}${
            errorEl.textContent?.trim() || ""
          }`;
        }
      }, 300);
    };

    const syncField = (el: Element, shouldAnnounce = false) => {
      if (
        !(
          el instanceof HTMLInputElement ||
          el instanceof HTMLSelectElement ||
          el instanceof HTMLTextAreaElement
        )
      ) {
        return;
      }

      let invalid = false;
      if (supportsUserInvalid) {
        invalid = el.matches(":user-invalid");
      } else {
        invalid = !el.validity.valid;
        el.classList.toggle("user-invalid-fallback", invalid);
        el.classList.toggle("user-valid-fallback", !invalid);
      }

      if (invalid) {
        if (shouldAnnounce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute("aria-invalid", "true");
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
        el.setAttribute("aria-invalid", "false");
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
      }
    };

    form.querySelectorAll("input, select, textarea").forEach((el) => {
      el.setAttribute("aria-invalid", "false");
    });

    const handleBlur = (e: Event) => {
      const target = e.target as Element;
      if (!supportsUserInvalid) {
        const state = dirtyState.get(target) || {
          hasInteracted: false,
          hasBlurred: false,
        };
        state.hasBlurred = true;
        dirtyState.set(target, state);
        if (state.hasInteracted) syncField(target, true);
        return;
      }
      syncField(target, true);
    };

    const handleInput = (e: Event) => {
      const target = e.target as Element;
      if (!supportsUserInvalid) {
        const state = dirtyState.get(target) || {
          hasInteracted: false,
          hasBlurred: false,
        };
        state.hasInteracted = true;
        dirtyState.set(target, state);
        if (state.hasBlurred) syncField(target);
        return;
      }
      if (target.hasAttribute("aria-invalid")) syncField(target);
    };

    const handleInvalid = (e: Event) => {
      const target = e.target as Element;
      announced.add(target);
      if (!supportsUserInvalid) {
        dirtyState.set(target, { hasInteracted: true, hasBlurred: true });
      }
      syncField(target);
    };

    form.addEventListener("blur", handleBlur, true);
    form.addEventListener("input", handleInput);
    form.addEventListener("change", handleBlur, true);
    form.addEventListener("invalid", handleInvalid, true);

    return () => {
      clearTimeout(announceTimer);
      form.removeEventListener("blur", handleBlur, true);
      form.removeEventListener("input", handleInput);
      form.removeEventListener("change", handleBlur, true);
      form.removeEventListener("invalid", handleInvalid, true);
    };
  }, [submitted]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      return;
    }

    const formData = new FormData(form);
    const data: SubmittedData = {
      name: String(formData.get("name") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      service: String(formData.get("service") || "").trim(),
      location: String(formData.get("location") || "").trim(),
      message: String(formData.get("message") || "").trim(),
    };

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(data);
    }, 300);
  };

  if (submitted) {
    const whatsappSummary = buildWhatsAppEnquiryUrl(
      `Hello RR Constructions & Developers,\nName: ${submitted.name}\nPhone: ${submitted.phone}\nService: ${submitted.service}\nPlot/Location: ${
        submitted.location || "Bangalore"
      }\nDetails: ${submitted.message}`
    );

    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-line bg-surface p-8 sm:p-10 space-y-6"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#18794e]/10 text-[#18794e]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-navy">
            Enquiry Ready — Thank You, {submitted.name}
          </h3>
          <p className="text-sm sm:text-base text-slate-brand leading-relaxed">
            Your project enquiry for{" "}
            <strong className="text-navy">{submitted.service}</strong> has been
            recorded. For the fastest response from our team in Horamavu, please
            send these details directly via WhatsApp.
          </p>
        </div>

        <dl className="grid gap-3 rounded-lg bg-white border border-line p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-wider text-slate-brand">
              Phone
            </dt>
            <dd className="font-semibold text-navy mt-0.5">{submitted.phone}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-slate-brand">
              Service
            </dt>
            <dd className="font-semibold text-navy mt-0.5">
              {submitted.service}
            </dd>
          </div>
          {submitted.location && (
            <div className="sm:col-span-2">
              <dt className="text-xs uppercase tracking-wider text-slate-brand">
                Site Location
              </dt>
              <dd className="font-semibold text-navy mt-0.5">
                {submitted.location}
              </dd>
            </div>
          )}
        </dl>

        <div className="flex flex-wrap gap-3">
          <a
            href={whatsappSummary}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-navy px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-light"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
            <span>Send Details on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(null)}
            className="inline-flex items-center justify-center rounded-md border border-line bg-white px-5 py-3.5 text-sm font-semibold text-navy transition hover:bg-surface cursor-pointer"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="rounded-2xl border border-line bg-white p-6 sm:p-9 shadow-[0_8px_36px_rgba(9,43,91,0.06)] space-y-6"
    >
      <div ref={announcerRef} aria-live="polite" className="visually-hidden" />

      <div className="space-y-1.5">
        <h3 className="text-2xl font-bold text-navy">Send a Project Enquiry</h3>
        <p className="text-sm text-slate-brand">
          Tell us about your plot or interior requirement. All fields marked{" "}
          <span className="text-[#b42318]">*</span> are required.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div className="flex flex-col">
          <label
            htmlFor="enquiry-name"
            className="text-sm font-semibold text-navy mb-1.5"
          >
            Full Name <span className="text-[#b42318]">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            required
            minLength={2}
            autoComplete="name"
            placeholder="e.g. Karthik Reddy"
            data-error="enquiry-name-error"
            className="form-control rounded-md border border-line bg-white px-4 py-3 text-sm text-navy placeholder:text-slate-brand/55 focus:border-navy focus:outline-none"
          />
          <p id="enquiry-name-error" className="field-error">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Please enter your full name (at least 2 characters).</span>
          </p>
        </div>

        {/* Phone Number */}
        <div className="flex flex-col">
          <label
            htmlFor="enquiry-phone"
            className="text-sm font-semibold text-navy mb-1.5"
          >
            Phone / WhatsApp Number <span className="text-[#b42318]">*</span>
          </label>
          <span
            id="enquiry-phone-hint"
            className="text-xs text-slate-brand mb-1.5"
          >
            10-digit Indian mobile number
          </span>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            required
            pattern="[\d\s+\-]{10,15}"
            autoComplete="tel"
            placeholder="+91 98455 40106"
            aria-describedby="enquiry-phone-hint"
            data-error="enquiry-phone-error"
            className="form-control rounded-md border border-line bg-white px-4 py-3 text-sm text-navy placeholder:text-slate-brand/55 focus:border-navy focus:outline-none"
          />
          <p id="enquiry-phone-error" className="field-error">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Please enter a valid 10-digit phone number.</span>
          </p>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Service Interested In */}
        <div className="flex flex-col">
          <label
            htmlFor="enquiry-service"
            className="text-sm font-semibold text-navy mb-1.5"
          >
            Service Required <span className="text-[#b42318]">*</span>
          </label>
          <select
            id="enquiry-service"
            name="service"
            required
            defaultValue=""
            data-error="enquiry-service-error"
            className="form-control rounded-md border border-line bg-white px-4 py-3 text-sm text-navy focus:border-navy focus:outline-none"
          >
            <option value="" disabled>
              Select a service
            </option>
            <option value="Residential Construction">
              Residential Construction
            </option>
            <option value="Real Estate & Property Development">
              Real Estate &amp; Property Development
            </option>
            <option value="Architectural Design & Planning">
              Architectural Design &amp; Planning
            </option>
            <option value="Interior Design">Interior Design</option>
            <option value="Project Management">Project Management</option>
            <option value="End-to-End Development & Construction">
              End-to-End Development &amp; Construction
            </option>
          </select>
          <p id="enquiry-service-error" className="field-error">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Please select the service you are looking for.</span>
          </p>
        </div>

        {/* Plot Location */}
        <div className="flex flex-col">
          <label
            htmlFor="enquiry-location"
            className="text-sm font-semibold text-navy mb-1.5"
          >
            Site Location in Bangalore
          </label>
          <input
            id="enquiry-location"
            name="location"
            type="text"
            placeholder="e.g. Horamavu, Kalkere, Kalyan Nagar"
            className="form-control rounded-md border border-line bg-white px-4 py-3 text-sm text-navy placeholder:text-slate-brand/55 focus:border-navy focus:outline-none"
          />
        </div>
      </div>

      {/* Project Details */}
      <div className="flex flex-col">
        <label
          htmlFor="enquiry-message"
          className="text-sm font-semibold text-navy mb-1.5"
        >
          Project Details <span className="text-[#b42318]">*</span>
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={4}
          required
          minLength={10}
          placeholder="Share plot dimensions (e.g. 30x40), number of floors, or interior requirements..."
          data-error="enquiry-message-error"
          className="form-control rounded-md border border-line bg-white px-4 py-3 text-sm text-navy placeholder:text-slate-brand/55 focus:border-navy focus:outline-none resize-y"
        />
        <p id="enquiry-message-error" className="field-error">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Please share a brief description of your project (min. 10 characters).</span>
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-navy px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-navy-light hover:shadow-md active:scale-[0.98] disabled:opacity-65 cursor-pointer"
        >
          <Send className="h-4 w-4" />
          <span>{isSubmitting ? "Preparing Enquiry..." : "Submit Enquiry"}</span>
        </button>

        <a
          href={SITE.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-navy hover:text-navy-light underline underline-offset-4 decoration-navy/30 hover:decoration-navy"
        >
          <WhatsAppIcon className="h-4 w-4 text-[#1da851]" />
          <span>Or chat directly on WhatsApp</span>
        </a>
      </div>
    </form>
  );
}
