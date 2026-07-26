"use client";

import { FormEvent, useState } from "react";

const companySizes = [
  "1–50 employees",
  "51–200 employees",
  "201–1,000 employees",
  "1,001–5,000 employees",
  "5,000+ employees",
];

const interests = [
  "Employer Branding",
  "Recruitment Marketing",
  "Talent Acquisition Strategy",
  "Executive Search",
  "Workforce Consulting",
  "Culture & Belonging",
  "Not sure yet",
];

const timelines = [
  "Immediately",
  "1–3 months",
  "3–6 months",
  "Just exploring",
];

type FieldErrors = Partial<
  Record<
    | "name"
    | "email"
    | "company"
    | "role"
    | "companySize"
    | "interest"
    | "timeline"
    | "message",
    string
  >
>;

const inputClasses =
  "w-full rounded-lg border border-navy-950/15 bg-white px-4 py-3 text-sm text-navy-950 placeholder:text-navy-500/50 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/30";

const labelClasses = "text-sm font-semibold text-navy-800";

export default function InquiryForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const data = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      company: String(formData.get("company") ?? "").trim(),
      role: String(formData.get("role") ?? "").trim(),
      companySize: String(formData.get("companySize") ?? "").trim(),
      interest: String(formData.get("interest") ?? "").trim(),
      timeline: String(formData.get("timeline") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };

    const nextErrors: FieldErrors = {};
    if (!data.name) nextErrors.name = "Please enter your name.";
    if (!data.email) {
      nextErrors.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!data.company) nextErrors.company = "Please enter your company name.";
    if (!data.role) nextErrors.role = "Please enter your role.";
    if (!data.companySize) nextErrors.companySize = "Please select a company size.";
    if (!data.interest) nextErrors.interest = "Please select an area of interest.";
    if (!data.timeline) nextErrors.timeline = "Please select a timeline.";
    if (!data.message) nextErrors.message = "Tell us a bit about your goals.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => null);
        setServerError(body?.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setServerError("Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-gold-400/40 bg-gold-100/40 p-10 text-center">
        <h2 className="font-serif text-2xl font-semibold text-navy-950">
          Thanks — your inquiry is in.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-navy-600">
          A member of our team will follow up within two business days. In
          the meantime, feel free to explore our{" "}
          <a href="/our-work" className="font-semibold text-gold-600 hover:text-gold-500">
            recent work
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClasses}>
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            className={`mt-2 ${inputClasses}`}
            placeholder="Jordan Rivera"
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className={labelClasses}>
            Work email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={`mt-2 ${inputClasses}`}
            placeholder="jordan@company.com"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="company" className={labelClasses}>
            Company name
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            className={`mt-2 ${inputClasses}`}
            placeholder="Acme Inc."
          />
          {errors.company && (
            <p className="mt-1.5 text-xs text-red-600">{errors.company}</p>
          )}
        </div>

        <div>
          <label htmlFor="role" className={labelClasses}>
            Your role
          </label>
          <input
            id="role"
            name="role"
            type="text"
            autoComplete="organization-title"
            className={`mt-2 ${inputClasses}`}
            placeholder="VP of People"
          />
          {errors.role && (
            <p className="mt-1.5 text-xs text-red-600">{errors.role}</p>
          )}
        </div>

        <div>
          <label htmlFor="companySize" className={labelClasses}>
            Company size
          </label>
          <select
            id="companySize"
            name="companySize"
            defaultValue=""
            className={`mt-2 ${inputClasses}`}
          >
            <option value="" disabled>
              Select a range
            </option>
            {companySizes.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
          {errors.companySize && (
            <p className="mt-1.5 text-xs text-red-600">{errors.companySize}</p>
          )}
        </div>

        <div>
          <label htmlFor="timeline" className={labelClasses}>
            Timeline
          </label>
          <select
            id="timeline"
            name="timeline"
            defaultValue=""
            className={`mt-2 ${inputClasses}`}
          >
            <option value="" disabled>
              Select a timeline
            </option>
            {timelines.map((timeline) => (
              <option key={timeline} value={timeline}>
                {timeline}
              </option>
            ))}
          </select>
          {errors.timeline && (
            <p className="mt-1.5 text-xs text-red-600">{errors.timeline}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="interest" className={labelClasses}>
          What are you primarily interested in?
        </label>
        <select
          id="interest"
          name="interest"
          defaultValue=""
          className={`mt-2 ${inputClasses}`}
        >
          <option value="" disabled>
            Select an area
          </option>
          {interests.map((interest) => (
            <option key={interest} value={interest}>
              {interest}
            </option>
          ))}
        </select>
        {errors.interest && (
          <p className="mt-1.5 text-xs text-red-600">{errors.interest}</p>
        )}
      </div>

      <div>
        <label htmlFor="message" className={labelClasses}>
          Tell us about your talent brand goals
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className={`mt-2 ${inputClasses}`}
          placeholder="What's prompting this inquiry? What does success look like in 6–12 months?"
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>
        )}
      </div>

      {serverError && (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center rounded-full bg-gold-400 px-6 py-3.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-300 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? "Submitting…" : "Submit Inquiry"}
      </button>
    </form>
  );
}
