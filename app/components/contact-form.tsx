"use client";

import { useState, type FormEvent } from "react";
import { company } from "./site-data";

const categories = ["Woven Fabrics", "Home Textiles", "Processing", "Stitching", "Other"];

const field =
  "mt-2 w-full rounded-md border border-line bg-white px-3.5 py-2.5 text-[14px] text-ink outline-none transition placeholder:text-[#9aa0b2] focus:border-navy focus:ring-2 focus:ring-navy/15";
const label = "text-[14px] font-medium text-ink";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();

    const body = [
      `Full Name: ${get("name")}`,
      `Company: ${get("company")}`,
      `Email: ${get("email")}`,
      `Phone: ${get("phone")}`,
      `Product Category: ${get("category")}`,
      `Estimated Quantity: ${get("quantity")}`,
      "",
      get("message"),
    ].join("\n");

    const subject = `Fabric enquiry from ${get("company") || get("name")}`;
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-xl border border-line bg-mist p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className={label}>Full Name *</span>
          <input name="name" required placeholder="Your full name" className={field} />
        </label>
        <label className="block">
          <span className={label}>Company Name *</span>
          <input
            name="company"
            required
            placeholder="Trading or sourcing company"
            className={field}
          />
        </label>
        <label className="block">
          <span className={label}>Email Address *</span>
          <input
            name="email"
            type="email"
            required
            placeholder="buyer@company.com"
            className={field}
          />
        </label>
        <label className="block">
          <span className={label}>Phone Number *</span>
          <input
            name="phone"
            type="tel"
            required
            placeholder="+92 300 0000000"
            className={field}
          />
        </label>
        <label className="block">
          <span className={label}>Product Category</span>
          <select name="category" defaultValue="Woven Fabrics" className={field}>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className={label}>Estimated Quantity *</span>
          <input
            name="quantity"
            required
            placeholder="e.g. 10,000 meters / 2,500 sets"
            className={field}
          />
        </label>
        <label className="block sm:col-span-2">
          <span className={label}>Message *</span>
          <textarea
            name="message"
            required
            rows={4}
            placeholder="Share fabric specifications, thread count, width, finish requirements, or delivery schedule."
            className={`${field} resize-y`}
          />
        </label>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="rounded-md bg-navy px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-navy-deep"
        >
          Send Your Enquiry
        </button>
        {sent && (
          <p role="status" className="text-[13px] text-muted">
            Your email app should open with the enquiry filled in. If it doesn&apos;t, write to{" "}
            <a className="font-semibold text-ink underline" href={`mailto:${company.email}`}>
              {company.email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
