import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { RotateCcw, Video, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Return & Refund Policy",
  description:
    "Alif Bookstore Return & Refund Policy: damaged or incorrect books reported within 7 to 10 days of delivery with an unboxing video are eligible for replacement or refund.",
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8A6408]">
          Store Policies
        </p>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-950">
          Return &amp; Refund Policy
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
          We inspect and pack every book carefully before dispatch. If an issue occurs in transit,
          our transparent return and refund process protects your order.
        </p>
      </div>

      <div className="bg-[#F6F3EB] border border-[#E7DFC8] rounded-[3px] p-6 space-y-2">
        <div className="flex items-center gap-2 text-zinc-950 font-bold text-sm">
          <RotateCcw className="w-4 h-4 text-[#8A6408]" />
          <span>Core Return &amp; Refund Guarantee</span>
        </div>
        <p className="text-sm text-zinc-800 leading-relaxed">
          Damaged or incorrect books reported within <strong>7 to 10 days</strong> of delivery with
          a clear <strong>unboxing video</strong> are eligible for replacement or refund.
        </p>
      </div>

      <div className="bg-white border border-zinc-200 rounded-[3px] p-6 sm:p-8 space-y-6 text-sm text-zinc-700 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-950">1. Eligibility Criteria</h2>
          <ul className="space-y-2 pt-1">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span>
                The issue must be reported within <strong>7 to 10 days</strong> from the India
                Post delivery date.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Video className="w-4 h-4 text-[#8A6408] shrink-0 mt-0.5" />
              <span>
                A <strong>continuous, unedited unboxing video</strong> clearly showing the sealed
                parcel label and the damaged, missing, or incorrect book is required.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span>
                Covers transit damage, missing pages/printing defects, or receiving the wrong book
                title.
              </span>
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-950">2. How to Request a Replacement or Refund</h2>
          <p>
            Send your unboxing video, book photos, and order details on WhatsApp at{" "}
            <a
              href="https://wa.me/917006494194"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-zinc-950 underline underline-offset-4 decoration-[#CD9C1D]"
            >
              +91 70064 94194
            </a>{" "}
            or email{" "}
            <a
              href="mailto:contact@alifbookstore.in"
              className="font-semibold text-zinc-950 underline underline-offset-4 decoration-[#CD9C1D]"
            >
              contact@alifbookstore.in
            </a>
            .
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-950">3. Processing Timeline</h2>
          <p>
            Once verified, we either dispatch a free replacement via India Post or process your
            refund directly to your UPI ID / Bank Account within 3 to 5 business days.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-950">4. Non-Eligible Cases</h2>
          <p>
            Books damaged after delivery, requests made after 10 days of delivery, or claims
            without an unboxing video are not eligible for return or refund.
          </p>
        </section>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/shipping-policy"
          className="h-11 px-5 rounded-[5px] bg-[#CD9C1D] text-zinc-950 text-xs font-bold hover:bg-[#b88a16] transition inline-flex items-center justify-center"
        >
          Shipping Policy
        </Link>
        <Link
          href="/contact"
          className="h-11 px-5 rounded-[5px] border border-zinc-300 text-zinc-900 text-xs font-semibold hover:bg-zinc-100 transition inline-flex items-center justify-center"
        >
          Contact Support
        </Link>
      </div>
    </div>
  );
}
