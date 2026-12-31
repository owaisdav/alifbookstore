import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for Alif Bookstore (alifbookstore.in), covering acceptance of terms, intellectual property, orders, prohibited activities, and governing law.",
  alternates: { canonical: "/terms-of-service" },
};

export default function TermsOfServicePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8A6408]">
          Store Policies
        </p>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-950">
          Terms of Service
        </h1>
        <p className="text-xs font-semibold text-zinc-500">
          Effective Date: 30 Dec 2026
        </p>
        <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
          This website (&ldquo;alifbookstore.in&rdquo;) is provided by Alif Bookstore
          (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;). By accessing and using this
          Site, you agree to comply with and be bound by these Terms of Service
          (&ldquo;ToS&rdquo;). If you do not agree with these ToS, please do not use this Site.
        </p>
      </div>

      <div className="bg-[#F6F3EB] border border-[#E7DFC8] rounded-[3px] p-5 sm:p-6 space-y-2 text-sm text-zinc-800 leading-relaxed">
        <h2 className="text-sm font-bold text-zinc-950 uppercase tracking-wide">
          Independent Storefront &amp; Domain Notice
        </h2>
        <p>
          As of <strong>30 Dec 2026</strong>, <strong>Alif Bookstore (alifbookstore.in)</strong> is
          an independent Islamic bookstore based in{" "}
          <strong>Achabal, Anantnag, Jammu &amp; Kashmir, India</strong>, and is{" "}
          <strong>not affiliated with any other website</strong>. The bookstore is owned by{" "}
          <strong>Seerat Hamid</strong>, while the website and technical platform are developed and
          managed by{" "}
          <a
            href="https://owaisdar.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-zinc-950 underline underline-offset-4 decoration-[#CD9C1D]"
          >
            Owais Dar
          </a>{" "}
          and{" "}
          <a
            href="https://imtiyazkumar.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-zinc-950 underline underline-offset-4 decoration-[#CD9C1D]"
          >
            Imtiyaz Kumar
          </a>
          . You can contact us for any query at{" "}
          <a
            href="tel:+917006494194"
            className="font-semibold text-zinc-950 underline underline-offset-4 decoration-[#CD9C1D]"
          >
            +91 70064 94194
          </a>
          ,{" "}
          <a
            href="mailto:contact@alifbookstore.in"
            className="font-semibold text-zinc-950 underline underline-offset-4 decoration-[#CD9C1D]"
          >
            contact@alifbookstore.in
          </a>
          , or via our{" "}
          <Link
            href="/contact"
            className="font-semibold text-zinc-950 underline underline-offset-4 decoration-[#CD9C1D]"
          >
            Contact page
          </Link>
          .
        </p>
      </div>

      <div className="bg-white border border-zinc-200 rounded-[3px] p-6 sm:p-8 space-y-6 text-sm text-zinc-700 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-950">1. Acceptance of Terms</h2>
          <p>
            By using this Site, you acknowledge that you have read, understood, and agree to be
            bound by these ToS, including our{" "}
            <Link
              href="/privacy-policy"
              className="font-semibold text-zinc-950 underline underline-offset-4 decoration-[#CD9C1D]"
            >
              Privacy Policy
            </Link>
            . You must be at least 18 years of age, or using the Site under parent or guardian
            supervision, to place an order.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-950">2. Changes to Terms of Service</h2>
          <p>
            We reserve the right to modify these ToS at any time. Any changes will be effective
            immediately upon posting on the Site. It is your responsibility to review these ToS
            periodically for updates. Your continued use of the Site after any changes constitutes
            your acceptance of the revised ToS.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-950">3. Intellectual Property</h2>
          <p>
            All content on this Site, including text, graphics, logos, images, and software, is the
            property of Alif Bookstore or its licensors and is protected by applicable copyright and
            intellectual property laws. You may not reproduce, distribute, or modify any content
            from this Site without our prior written consent.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-950">4. Orders, Pricing &amp; Payments</h2>
          <p>
            All book prices are listed in Indian Rupees (₹ / INR). Orders submitted through our
            checkout flow are confirmed via WhatsApp (+91 70064 94194) once payment via UPI, Google
            Pay, PhonePe, or Bank Account Transfer is verified. Shipping, returns, and refunds are
            governed by our{" "}
            <Link
              href="/shipping-policy"
              className="font-semibold text-zinc-950 underline underline-offset-4 decoration-[#CD9C1D]"
            >
              Shipping Policy
            </Link>{" "}
            and{" "}
            <Link
              href="/refund-policy"
              className="font-semibold text-zinc-950 underline underline-offset-4 decoration-[#CD9C1D]"
            >
              Return &amp; Refund Policy
            </Link>
            .
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-950">5. Prohibited Activities</h2>
          <p>You agree not to engage in any of the following activities on this Site:</p>
          <ul className="list-disc pl-5 space-y-1.5 text-zinc-700">
            <li>Violating any applicable laws or regulations.</li>
            <li>Transmitting any viruses, malware, or other malicious code.</li>
            <li>Impersonating others or providing false order or delivery information.</li>
            <li>Interfering with the security of the Site or other users.</li>
            <li>Posting or sharing inappropriate or offensive content.</li>
            <li>Attempting to gain unauthorized access to any part of the Site.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-950">6. Privacy</h2>
          <p>
            Our{" "}
            <Link
              href="/privacy-policy"
              className="font-semibold text-zinc-950 underline underline-offset-4 decoration-[#CD9C1D]"
            >
              Privacy Policy
            </Link>{" "}
            outlines how we handle checkout details, Google Analytics, and browser storage. By
            using this Site, you consent to those practices.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-950">7. Disclaimers and Limitations</h2>
          <p>
            This Site is provided on an &ldquo;as is&rdquo; basis without warranties of any kind.
            While we strive to keep book details, stock, and pricing accurate, we do not warrant
            that the Site will be uninterrupted or error free. To the maximum extent permitted by
            law, Alif Bookstore shall not be liable for indirect or consequential damages arising
            from your use of the Site.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-950">8. Termination</h2>
          <p>
            We reserve the right to suspend or restrict access to the Site at our discretion,
            without notice, for any violation of these ToS or misuse of the service.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-950">9. Governing Law</h2>
          <p>
            These ToS are governed by and construed in accordance with the laws of India. Any
            disputes arising out of these ToS shall be subject to the jurisdiction of the courts in
            Anantnag, Jammu &amp; Kashmir, India.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-950">10. Contact Us</h2>
          <p>
            If you have any questions or concerns regarding these Terms of Service, please contact
            us on WhatsApp or phone at{" "}
            <a
              href="tel:+917006494194"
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
          <p className="font-semibold text-zinc-950 pt-1">Thank you for using Alif Bookstore.</p>
        </section>
      </div>
    </div>
  );
}
