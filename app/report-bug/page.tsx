"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Bug, Send, ExternalLink, CheckCircle2, ChevronDown, Check } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/books";

const ISSUE_TYPES = [
  "Broken Link or Page Error",
  "Book Search or Catalogue Issue",
  "Checkout or WhatsApp Order Issue",
  "Mobile Layout or Display Bug",
  "Other Technical Issue",
];

export default function ReportBugPage() {
  const [issueType, setIssueType] = useState(ISSUE_TYPES[0]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [pageUrl, setPageUrl] = useState("");
  const [details, setDetails] = useState("");
  const [contact, setContact] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!details.trim()) return;

    const message = [
      `*Website Bug Report | Alif Bookstore*`,
      `*Issue Type:* ${issueType}`,
      pageUrl.trim() ? `*Page URL:* ${pageUrl.trim()}` : "",
      `*Details:* ${details.trim()}`,
      contact.trim() ? `*Reporter Contact:* ${contact.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    setSubmitted(true);
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8A6408]">
          Technical Support
        </p>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-950 flex items-center gap-3">
          <Bug className="w-8 h-8 text-[#CD9C1D] shrink-0" />
          <span>Report a Bug or Issue</span>
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
          Spotted a broken link, display glitch, or search issue on Alif Bookstore? Let us know so
          we can fix it quickly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white border border-zinc-200 rounded-[3px] p-6 space-y-4"
        >
          <div className="space-y-1.5" ref={dropdownRef}>
            <span id="issueTypeLabel" className="block text-xs font-bold text-zinc-900">
              Issue Category
            </span>
            <div className="relative">
              <button
                type="button"
                aria-labelledby="issueTypeLabel"
                aria-expanded={dropdownOpen}
                aria-haspopup="listbox"
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="w-full h-11 px-3.5 rounded-[5px] border border-[#E7DFC8] bg-[#F6F3EB] hover:border-[#CD9C1D] text-sm font-medium text-zinc-950 flex items-center justify-between gap-2 transition focus:outline-none focus:ring-2 focus:ring-[#CD9C1D] cursor-pointer"
              >
                <span className="truncate">{issueType}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#8A6408] shrink-0 transition-transform ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {dropdownOpen && (
                <ul
                  role="listbox"
                  aria-labelledby="issueTypeLabel"
                  className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-[#E7DFC8] rounded-[5px] shadow-lg py-1 z-30"
                >
                  {ISSUE_TYPES.map((type) => {
                    const selected = type === issueType;
                    return (
                      <li key={type}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={selected}
                          onClick={() => {
                            setIssueType(type);
                            setDropdownOpen(false);
                          }}
                          className={`w-full px-3.5 py-2.5 text-left text-sm flex items-center justify-between gap-2 transition cursor-pointer ${
                            selected
                              ? "bg-[#F6F3EB] text-zinc-950 font-bold"
                              : "text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950"
                          }`}
                        >
                          <span>{type}</span>
                          {selected && <Check className="w-4 h-4 text-[#8A6408] shrink-0" />}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="pageUrl" className="block text-xs font-bold text-zinc-900">
              Page Link (Optional)
            </label>
            <input
              id="pageUrl"
              type="text"
              value={pageUrl}
              onChange={(e) => setPageUrl(e.target.value)}
              placeholder="e.g. https://alifbookstore.in/catalogue"
              className="w-full h-11 px-3.5 rounded-[5px] border border-zinc-300 bg-white text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="details" className="block text-xs font-bold text-zinc-900">
              What Happened?
            </label>
            <textarea
              id="details"
              required
              rows={4}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Describe the bug or issue you noticed..."
              className="w-full p-3.5 rounded-[5px] border border-zinc-300 bg-white text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact" className="block text-xs font-bold text-zinc-900">
              Your Name or Email (Optional)
            </label>
            <input
              id="contact"
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="Optional contact for follow up"
              className="w-full h-11 px-3.5 rounded-[5px] border border-zinc-300 bg-white text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900"
            />
          </div>

          <button
            type="submit"
            className="h-11 w-full px-5 rounded-[5px] bg-[#CD9C1D] hover:bg-[#b88a16] text-zinc-950 text-xs font-bold transition inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Send Bug Report on WhatsApp</span>
          </button>

          {submitted && (
            <div className="flex items-center gap-2 text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-[5px] p-3">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Thank you! Your report is ready in WhatsApp.</span>
            </div>
          )}
        </form>

        <div className="lg:col-span-5 space-y-4">
          <div className="bg-[#F6F3EB] border border-[#E7DFC8] rounded-[3px] p-5 space-y-3">
            <h2 className="text-sm font-bold text-zinc-950">Website Built By</h2>
            <div className="space-y-2.5 pt-1">
              <a
                href="https://owaisdar.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 bg-white border border-[#E7DFC8] rounded-[5px] hover:border-[#CD9C1D] transition"
              >
                <span className="text-xs font-bold text-zinc-950">Owais Dar</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#8A6408]" />
              </a>
              <a
                href="https://imtiyazkumar.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 bg-white border border-[#E7DFC8] rounded-[5px] hover:border-[#CD9C1D] transition"
              >
                <span className="text-xs font-bold text-zinc-950">Imtiyaz Kumar</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#8A6408]" />
              </a>
            </div>
          </div>

          <div className="bg-zinc-950 text-white border-t-2 border-[#CD9C1D] rounded-[3px] p-5 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#CD9C1D]">
              Direct Email
            </h3>
            <p className="text-xs text-zinc-300 leading-relaxed">
              You can also email screenshots or technical details to{" "}
              <a
                href="mailto:contact@alifbookstore.in?subject=Bug%20Report%20-%20Alif%20Bookstore"
                className="text-white font-semibold underline underline-offset-4 decoration-[#CD9C1D]"
              >
                contact@alifbookstore.in
              </a>
              .
            </p>
            <div className="pt-2">
              <Link
                href="/catalogue"
                className="text-xs font-semibold text-zinc-300 hover:text-white underline underline-offset-4"
              >
                Return to Book Catalogue
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
