"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-zinc-50 text-zinc-950 antialiased">
        <div className="min-h-screen flex items-center justify-center px-4">
          <div className="max-w-md w-full bg-[#F6F3EB] border border-[#E7DFC8] rounded-[3px] p-8 text-center space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8A6408]">
              Alif Bookstore
            </p>
            <h1 className="text-2xl font-black text-zinc-950">Unexpected Error</h1>
            <p className="text-sm text-zinc-600">
              Please reload the page or return to the storefront.
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => reset()}
                className="h-10 px-5 rounded-[5px] bg-[#CD9C1D] text-zinc-950 text-xs font-bold cursor-pointer"
              >
                Try Again
              </button>
              <a
                href="/"
                className="h-10 px-5 rounded-[5px] border border-zinc-300 bg-white text-zinc-900 text-xs font-semibold inline-flex items-center"
              >
                Home
              </a>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
