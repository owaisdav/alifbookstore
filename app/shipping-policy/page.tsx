import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Truck, PackageCheck, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Shipping Policy",
  description:
    "Alif Bookstore Shipping Policy: location-based India Post Registered Parcel and Speed Post delivery across India from Achabal, Anantnag, Jammu & Kashmir.",
  alternates: { canonical: "/shipping-policy" },
};

export default function ShippingPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8A6408]">
          Store Policies
        </p>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-950">
          Shipping Policy
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
          We deliver authentic Islamic books across India from our bookstore in Achabal, Anantnag,
          Jammu &amp; Kashmir using trusted India Post services.
        </p>
      </div>

      <div className="bg-[#F6F3EB] border border-[#E7DFC8] rounded-[3px] p-6 space-y-2">
        <div className="flex items-center gap-2 text-zinc-950 font-bold text-sm">
          <Truck className="w-4 h-4 text-[#8A6408]" />
          <span>India Post Delivery Charges</span>
        </div>
        <p className="text-sm text-zinc-800 leading-relaxed">
          Location-based <strong>India Post Registered Parcel / Speed Post</strong> charges apply,
          calculated according to parcel weight and destination PIN code.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white border border-zinc-200 rounded-[3px] p-5 space-y-2">
          <PackageCheck className="w-5 h-5 text-[#8A6408]" />
          <h2 className="text-sm font-bold text-zinc-950">Carefully Packed Protective Dispatch</h2>
          <p className="text-xs text-zinc-600 leading-relaxed">
            Every book is packed with protective wrapping to shield book corners, spines, and
            hardcovers during long-distance transit.
          </p>
        </div>
        <div className="bg-white border border-zinc-200 rounded-[3px] p-5 space-y-2">
          <MapPin className="w-5 h-5 text-[#8A6408]" />
          <h2 className="text-sm font-bold text-zinc-950">All India PIN Code Coverage</h2>
          <p className="text-xs text-zinc-600 leading-relaxed">
            India Post delivers reliably to metro cities, towns, and rural PIN codes across every
            state and union territory in India.
          </p>
        </div>
      </div>

      <div className="bg-white border border-zinc-200 rounded-[3px] p-6 sm:p-8 space-y-6 text-sm text-zinc-700 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-950">1. Dispatch Time</h2>
          <p>
            Once your order and UPI / Bank Transfer payment are confirmed on WhatsApp, your books
            are packed and dispatched within 1 to 2 business days (excluding Sundays and public
            holidays).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-950">2. Estimated Delivery Time</h2>
          <p>
            Delivery typically takes 3 to 5 business days for major cities and Jammu &amp; Kashmir,
            and 5 to 8 business days for remote locations via India Post Registered Parcel or Speed
            Post.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-950">3. Tracking Your Parcel</h2>
          <p>
            After dispatch, we send your India Post consignment number on WhatsApp so you can
            track your parcel directly on{" "}
            <a
              href="https://www.indiapost.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-zinc-950 underline underline-offset-4 decoration-[#CD9C1D]"
            >
              indiapost.gov.in
            </a>
            .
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
