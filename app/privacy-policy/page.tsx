import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, BarChart3, Lock } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the Privacy Policy of Alif Bookstore (alifbookstore.in). Learn how we handle checkout details, Google Analytics, and browser storage.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8A6408]">
          Store Policies
        </p>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-950">
          Privacy Policy
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
          Alif Bookstore respects your privacy. We keep our storefront simple and do not require
          customer accounts, passwords, or unnecessary personal profiles to browse or order books.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#F6F3EB] border border-[#E7DFC8] rounded-[3px] p-5 space-y-2">
          <Lock className="w-5 h-5 text-[#8A6408]" />
          <h2 className="text-sm font-bold text-zinc-950">No Unnecessary Collection</h2>
          <p className="text-xs text-zinc-600 leading-relaxed">
            We do not collect, store, or sell personal browsing profiles, credit card numbers, or
            account credentials on our website.
          </p>
        </div>
        <div className="bg-[#F6F3EB] border border-[#E7DFC8] rounded-[3px] p-5 space-y-2">
          <BarChart3 className="w-5 h-5 text-[#8A6408]" />
          <h2 className="text-sm font-bold text-zinc-950">Google Analytics &amp; Tag Manager</h2>
          <p className="text-xs text-zinc-600 leading-relaxed">
            We use Google Tag Manager and Google Analytics to understand general visitor metrics
            such as city, state, device type, and popular books.
          </p>
        </div>
        <div className="bg-[#F6F3EB] border border-[#E7DFC8] rounded-[3px] p-5 space-y-2">
          <ShieldCheck className="w-5 h-5 text-[#8A6408]" />
          <h2 className="text-sm font-bold text-zinc-950">Direct WhatsApp Orders</h2>
          <p className="text-xs text-zinc-600 leading-relaxed">
            Shipping details you enter at checkout are shared directly via WhatsApp only to confirm
            your order and dispatch your parcel via India Post.
          </p>
        </div>
      </div>

      <div className="bg-white border border-zinc-200 rounded-[3px] p-6 sm:p-8 space-y-6 text-sm text-zinc-700 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-950">1. Information You Provide</h2>
          <p>
            When you place an order through our checkout page, you enter your name, phone number,
            delivery address, PIN code, and selected books so they can be sent to our official
            WhatsApp order desk (+91 70064 94194). This information is used strictly to verify UPI or
            bank transfer payments and ship your books via India Post.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-950">
            2. Analytics &amp; Local Browser Storage
          </h2>
          <p>
            We use Google Analytics via Google Tag Manager (GTM) to view aggregated traffic reports
            (including city, state, referral source, and page views) so we can improve book
            availability and site performance. Your shopping cart and wishlist are saved locally in
            your own browser (`localStorage`) for your convenience.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-950">3. Third-Party Sharing</h2>
          <p>
            We never sell, rent, or trade your phone number or address to marketers. Delivery
            details are shared only with India Post for parcel dispatch and tracking.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-950">4. Contact Us</h2>
          <p>
            For any privacy questions, reach us at{" "}
            <a
              href="mailto:contact@alifbookstore.in"
              className="font-semibold text-zinc-950 underline underline-offset-4 decoration-[#CD9C1D]"
            >
              contact@alifbookstore.in
            </a>{" "}
            or WhatsApp{" "}
            <a
              href="tel:+917006494194"
              className="font-semibold text-zinc-950 underline underline-offset-4 decoration-[#CD9C1D]"
            >
              +91 70064 94194
            </a>{" "}
            (Alif Bookstore, Achabal, Anantnag, Jammu &amp; Kashmir 192201).
          </p>
        </section>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/catalogue"
          className="h-11 px-5 rounded-[5px] bg-[#CD9C1D] text-zinc-950 text-xs font-bold hover:bg-[#b88a16] transition inline-flex items-center justify-center"
        >
          View Catalogue
        </Link>
        <Link
          href="/refund-policy"
          className="h-11 px-5 rounded-[5px] border border-zinc-300 text-zinc-900 text-xs font-semibold hover:bg-zinc-100 transition inline-flex items-center justify-center"
        >
          Refund Policy
        </Link>
      </div>
    </div>
  );
}
