"use client";

import Link from "next/link";
import { RotateCcw, BookOpen, Bug } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
      <div className="bg-[#F6F3EB] border border-[#E7DFC8] rounded-[3px] p-8 sm:p-10 space-y-5">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8A6408]">
          Something Went Wrong
        </p>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-950">
          Unable to Load This Page
        </h1>
        <p className="text-sm text-zinc-600 leading-relaxed max-w-md mx-auto">
          {error.message || "An unexpected error occurred while loading this page."}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="h-11 px-5 rounded-[5px] bg-[#CD9C1D] hover:bg-[#b88a16] text-zinc-950 text-xs font-bold transition inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
          <Link
            href="/catalogue"
            className="h-11 px-5 rounded-[5px] border border-zinc-300 bg-white hover:bg-zinc-100 text-zinc-900 text-xs font-semibold transition inline-flex items-center justify-center gap-2"
          >
            <BookOpen className="w-4 h-4" />
            <span>View Catalogue</span>
          </Link>
        </div>
        <div className="pt-2">
          <Link
            href="/report-bug"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-600 hover:text-zinc-950 underline underline-offset-4 decoration-[#CD9C1D]"
          >
            <Bug className="w-3.5 h-3.5" />
            <span>Report this issue</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
