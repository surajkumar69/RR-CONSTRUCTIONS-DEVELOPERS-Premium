"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowDown,
  Building2,
  CheckCircle2,
  FileText,
  Home,
  Info,
  Landmark,
  Layers,
  Send,
  ShieldAlert,
} from "lucide-react";
import { FINANCIAL_INSTITUTIONS, LOAN_SERVICES } from "@/data/content";
import { buildWhatsAppEnquiryUrl, SITE } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

const LOAN_ICONS = [Home, Layers, Landmark, Building2, FileText];

interface LoanSubmission {
  fullName: string;
  mobile: string;
  loanType: string;
  propertyLocation: string;
  loanAmount: string;
  requirements: string;
}

export function HomeLoanSection() {
  const [selectedLoanType, setSelectedLoanType] = useState("");
  const [submitted, setSubmitted] = useState<LoanSubmission | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formRef = useRef<HTMLFormElement | null>(null);
  const formContainerRef = useRef<HTMLDivElement | null>(null);
  const announcerRef = useRef<HTMLDivElement | null>(null);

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

  const scrollToForm = (loanType?: string) => {
    if (loanType) {
      setSelectedLoanType(loanType);
      setSubmitted(null);
    }
    formContainerRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) return;

    const formData = new FormData(form);
    const payload: LoanSubmission = {
      fullName: String(formData.get("fullName") || "").trim(),
      mobile: String(formData.get("mobile") || "").trim(),
      loanType: String(formData.get("loanType") || "").trim(),
      propertyLocation: String(formData.get("propertyLocation") || "").trim(),
      loanAmount: String(formData.get("loanAmount") || "").trim(),
      requirements: String(formData.get("requirements") || "").trim(),
    };

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(payload);
    }, 280);
  };

  return (
    <section
      id="home-loans"
      className="scroll-mt-28 py-20 sm:py-28 bg-surface border-y border-line/70 bg-arch-grid-light"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-16">
        {/* Top Split Header + Visual */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7 space-y-6 reveal-on-scroll">
            <div className="inline-flex items-center gap-2 rounded-full border border-navy/20 bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-navy shadow-sm">
              <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Home Loan &amp; Property Financing Assistance</span>
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl lg:text-[2.75rem] leading-[1.12]">
              Your Dream Property, Made Easier with the Right Financing.
            </h2>

            <p className="text-base sm:text-[17px] text-slate-brand leading-relaxed max-w-2xl">
              Alongside architectural planning, construction, and development,{" "}
              <strong className="text-navy">{SITE.name}</strong> provides loan
              assistance and coordination to help customers explore suitable
              home and property financing options for their projects in
              Bangalore.
            </p>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => scrollToForm()}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-navy px-7 py-4 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-navy-light hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Apply for Loan Assistance</span>
                <ArrowDown className="h-4 w-4" />
              </button>
              <a
                href={buildWhatsAppEnquiryUrl(
                  "Hello, I would like loan assistance and coordination details for my property/home construction project in Bangalore."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-md border border-navy/25 bg-white px-6 py-4 text-sm font-semibold text-navy shadow-sm transition-all duration-200 hover:border-navy hover:bg-navy/5"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#1da851]" />
                <span>WhatsApp Loan Enquiry</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 reveal-on-scroll">
            <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_22px_54px_rgba(9,43,91,0.12)]">
              <img
                src="/images/service-planning.jpg"
                alt="Property planning and residential financing consultation desk with floor plans and 3D elevation (illustrative visual)"
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* 5 Loan Services Cards */}
        <div className="space-y-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy">
                Financing Categories
              </p>
              <h3 className="mt-1 text-2xl font-bold text-navy sm:text-3xl">
                Loan Assistance Options
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-brand">
              Select a category below to pre-fill the enquiry form.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {LOAN_SERVICES.map((loan, idx) => {
              const Icon = LOAN_ICONS[idx] ?? Landmark;
              const isSelected = selectedLoanType === loan.title;
              return (
                <article
                  key={loan.id}
                  className={`group flex flex-col justify-between rounded-2xl border bg-white p-6 sm:p-7 shadow-[0_4px_18px_rgba(9,43,91,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(9,43,91,0.1)] ${
                    idx < 3 ? "lg:col-span-2" : "lg:col-span-3"
                  } ${
                    isSelected
                      ? "border-navy ring-1 ring-navy/25"
                      : "border-line hover:border-navy/35"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy/8 text-navy transition-colors group-hover:bg-navy group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-display text-xs font-extrabold tracking-[0.18em] text-navy/50">
                        {loan.number}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-lg font-bold text-navy">
                        {loan.title}
                      </h4>
                      <p className="text-sm text-slate-brand leading-relaxed">
                        {loan.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-line/80 pt-4 text-xs">
                    <span className="text-slate-brand font-medium pr-2">
                      {loan.bestFor}
                    </span>
                    <button
                      type="button"
                      onClick={() => scrollToForm(loan.title)}
                      className="shrink-0 font-bold text-navy underline underline-offset-4 decoration-navy/30 hover:decoration-navy cursor-pointer"
                    >
                      Enquire
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Financial Institutions (Text/Monogram only — no unauthorized third-party logos) */}
        <div className="rounded-2xl border border-line bg-white p-7 sm:p-10 shadow-[0_6px_26px_rgba(9,43,91,0.05)] space-y-6">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy">
                Financing Options
              </p>
              <h3 className="text-2xl font-bold text-navy">
                Financial Institutions We Help Coordinate With
              </h3>
            </div>
            <p className="text-xs text-slate-brand max-w-md md:text-right">
              Listed for informational reference only. Official institution
              logos are not displayed without written authorization.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FINANCIAL_INSTITUTIONS.map((inst) => (
              <div
                key={inst.name}
                className="flex items-center gap-4 rounded-xl border border-line bg-surface/65 p-5 transition-colors hover:border-navy/30 hover:bg-surface"
              >
                <div
                  aria-hidden="true"
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-navy text-xs font-extrabold tracking-[0.14em] text-white"
                >
                  {inst.monogram}
                </div>
                <div className="min-w-0">
                  <p className="font-display text-sm sm:text-base font-bold text-navy leading-snug">
                    {inst.name}
                  </p>
                  <p className="text-xs text-slate-brand mt-0.5">{inst.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Loan Enquiry Form + Important Disclaimer */}
        <div
          ref={formContainerRef}
          className="scroll-mt-32 grid gap-8 lg:grid-cols-12 lg:items-start"
        >
          {/* Left Context & Mandatory Disclaimer */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-navy p-7 sm:p-8 text-white bg-arch-grid shadow-lg space-y-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70">
                Dedicated Loan Coordination
              </p>
              <h3 className="text-2xl font-bold leading-snug">
                Need Guidance Before Starting Your Build?
              </h3>
              <p className="text-sm text-white/82 leading-relaxed">
                Share your loan type, property location in Bangalore, and
                approximate requirement. Our team coordinates with you on
                general documentation readiness and connects your enquiry with
                relevant financing options.
              </p>
              <a
                href={buildWhatsAppEnquiryUrl(
                  "Hello, I would like to request Home Loan / Property Financing assistance."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-md bg-[#25D366] px-6 py-3.5 text-sm font-bold text-[#062112] shadow-md transition-all hover:bg-[#2be06f]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <div className="rounded-2xl border border-navy/15 bg-white p-6 space-y-3 shadow-sm">
              <div className="flex items-center gap-2 text-navy">
                <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                <h4 className="text-xs font-bold uppercase tracking-[0.16em]">
                  Important Financing Disclaimer
                </h4>
              </div>
              <p className="text-xs leading-relaxed text-slate-brand">
                <strong className="text-navy">{SITE.name}</strong> provides loan
                assistance and coordination only. We are{" "}
                <strong className="text-navy">
                  not a bank, lender, NBFC, or officially authorized financial
                  partner
                </strong>{" "}
                of any institution listed above unless expressly documented in
                writing.
              </p>
              <p className="text-xs leading-relaxed text-slate-brand">
                Loan approval, eligibility, sanctioned amounts, interest rates,
                processing timelines, and terms &amp; conditions are solely
                subject to the respective financial institution&rsquo;s policies
                and independent verification.
              </p>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-2xl border border-line bg-white p-8 sm:p-10 shadow-[0_8px_36px_rgba(9,43,91,0.06)] space-y-6"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#18794e]/10 text-[#18794e]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-navy">
                    Loan Assistance Request Prepared
                  </h3>
                  <p className="text-sm sm:text-base text-slate-brand leading-relaxed">
                    Thank you, <strong className="text-navy">{submitted.fullName}</strong>.
                    Your enquiry for <strong className="text-navy">{submitted.loanType}</strong>{" "}
                    is ready to share with our team via WhatsApp for prompt
                    coordination. No loan application has been submitted to any
                    bank or lender.
                  </p>
                </div>

                <dl className="grid gap-3 rounded-lg bg-surface border border-line p-4 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-slate-brand">
                      Mobile
                    </dt>
                    <dd className="font-semibold text-navy mt-0.5">
                      {submitted.mobile}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-slate-brand">
                      Loan Type
                    </dt>
                    <dd className="font-semibold text-navy mt-0.5">
                      {submitted.loanType}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-slate-brand">
                      Property Location
                    </dt>
                    <dd className="font-semibold text-navy mt-0.5">
                      {submitted.propertyLocation}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-slate-brand">
                      Approximate Amount
                    </dt>
                    <dd className="font-semibold text-navy mt-0.5">
                      {submitted.loanAmount}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppEnquiryUrl(
                      `Hello ${SITE.name},\nI would like to request Home Loan / Property Financing assistance.\n\nName: ${submitted.fullName}\nMobile: ${submitted.mobile}\nLoan Type: ${submitted.loanType}\nProperty Location: ${submitted.propertyLocation}\nApproximate Loan Amount: ${submitted.loanAmount}${
                        submitted.requirements
                          ? `\nAdditional Requirements: ${submitted.requirements}`
                          : ""
                      }`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-navy px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-navy-light"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                    <span>Send Loan Request on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="inline-flex items-center justify-center rounded-md border border-line bg-white px-5 py-3.5 text-sm font-semibold text-navy transition hover:bg-surface cursor-pointer"
                  >
                    Edit / New Request
                  </button>
                </div>
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="rounded-2xl border border-line bg-white p-6 sm:p-9 shadow-[0_8px_36px_rgba(9,43,91,0.06)] space-y-5"
              >
                <div
                  ref={announcerRef}
                  aria-live="polite"
                  className="visually-hidden"
                />

                <div className="space-y-1">
                  <h3 className="text-2xl font-bold text-navy">
                    Apply for Loan Assistance
                  </h3>
                  <p className="text-sm text-slate-brand">
                    Fields marked <span className="text-[#b42318]">*</span> are
                    required.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Full Name */}
                  <div className="flex flex-col">
                    <label
                      htmlFor="loan-full-name"
                      className="text-sm font-semibold text-navy mb-1.5"
                    >
                      Full Name <span className="text-[#b42318]">*</span>
                    </label>
                    <input
                      id="loan-full-name"
                      name="fullName"
                      type="text"
                      required
                      minLength={2}
                      autoComplete="name"
                      placeholder="e.g. Suresh Gowda"
                      data-error="loan-name-error"
                      className="form-control rounded-md border border-line bg-white px-4 py-3 text-sm text-navy placeholder:text-slate-brand/55 focus:border-navy focus:outline-none"
                    />
                    <p id="loan-name-error" className="field-error">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>Please enter your full name.</span>
                    </p>
                  </div>

                  {/* Mobile Number */}
                  <div className="flex flex-col">
                    <label
                      htmlFor="loan-mobile"
                      className="text-sm font-semibold text-navy mb-1.5"
                    >
                      Mobile Number <span className="text-[#b42318]">*</span>
                    </label>
                    <input
                      id="loan-mobile"
                      name="mobile"
                      type="tel"
                      required
                      pattern="[\d\s+\-]{10,15}"
                      autoComplete="tel"
                      placeholder="+91 98455 40106"
                      data-error="loan-mobile-error"
                      className="form-control rounded-md border border-line bg-white px-4 py-3 text-sm text-navy placeholder:text-slate-brand/55 focus:border-navy focus:outline-none"
                    />
                    <p id="loan-mobile-error" className="field-error">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>Please enter a valid mobile number.</span>
                    </p>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Loan Type */}
                  <div className="flex flex-col">
                    <label
                      htmlFor="loan-type"
                      className="text-sm font-semibold text-navy mb-1.5"
                    >
                      Loan Type <span className="text-[#b42318]">*</span>
                    </label>
                    <select
                      id="loan-type"
                      name="loanType"
                      required
                      value={selectedLoanType}
                      onChange={(e) => setSelectedLoanType(e.target.value)}
                      data-error="loan-type-error"
                      className="form-control rounded-md border border-line bg-white px-4 py-3 text-sm text-navy focus:border-navy focus:outline-none"
                    >
                      <option value="" disabled>
                        Select loan type
                      </option>
                      {LOAN_SERVICES.map((loan) => (
                        <option key={loan.id} value={loan.title}>
                          {loan.title}
                        </option>
                      ))}
                    </select>
                    <p id="loan-type-error" className="field-error">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>Please select a loan type.</span>
                    </p>
                  </div>

                  {/* Property Location */}
                  <div className="flex flex-col">
                    <label
                      htmlFor="loan-location"
                      className="text-sm font-semibold text-navy mb-1.5"
                    >
                      Property Location <span className="text-[#b42318]">*</span>
                    </label>
                    <input
                      id="loan-location"
                      name="propertyLocation"
                      type="text"
                      required
                      minLength={2}
                      placeholder="e.g. Horamavu, Bangalore"
                      data-error="loan-location-error"
                      className="form-control rounded-md border border-line bg-white px-4 py-3 text-sm text-navy placeholder:text-slate-brand/55 focus:border-navy focus:outline-none"
                    />
                    <p id="loan-location-error" className="field-error">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>Please enter the property location.</span>
                    </p>
                  </div>
                </div>

                {/* Approximate Loan Amount */}
                <div className="flex flex-col">
                  <label
                    htmlFor="loan-amount"
                    className="text-sm font-semibold text-navy mb-1.5"
                  >
                    Approximate Loan Amount{" "}
                    <span className="text-[#b42318]">*</span>
                  </label>
                  <input
                    id="loan-amount"
                    name="loanAmount"
                    type="text"
                    required
                    minLength={2}
                    placeholder="e.g. ₹40 Lakhs / ₹75 Lakhs"
                    data-error="loan-amount-error"
                    className="form-control rounded-md border border-line bg-white px-4 py-3 text-sm text-navy placeholder:text-slate-brand/55 focus:border-navy focus:outline-none"
                  />
                  <p id="loan-amount-error" className="field-error">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>Please enter an approximate loan amount.</span>
                  </p>
                </div>

                {/* Additional Requirements */}
                <div className="flex flex-col">
                  <label
                    htmlFor="loan-requirements"
                    className="text-sm font-semibold text-navy mb-1.5"
                  >
                    Additional Requirements
                  </label>
                  <textarea
                    id="loan-requirements"
                    name="requirements"
                    rows={3}
                    placeholder="Optional: plot purchase status, construction stage, preferred institution..."
                    className="form-control rounded-md border border-line bg-white px-4 py-3 text-sm text-navy placeholder:text-slate-brand/55 focus:border-navy focus:outline-none resize-y"
                  />
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-navy px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-navy-light hover:shadow-md active:scale-[0.98] disabled:opacity-65 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>
                      {isSubmitting
                        ? "Preparing Request..."
                        : "Request Loan Assistance"}
                    </span>
                  </button>

                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-brand">
                    <Info className="h-3.5 w-3.5 shrink-0 text-navy" />
                    <span>Assistance &amp; coordination enquiry only</span>
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
