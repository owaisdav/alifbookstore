"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import BookCover from "@/components/BookCover";
import {
  ArrowLeft,
  Trash2,
  Minus,
  Plus,
  ShoppingBag,
  Truck,
  MessageCircle,
} from "lucide-react";
import {
  DELIVERY_LABEL,
  buildCartWhatsAppMessage,
  buildWhatsAppUrl,
  formatINR,
} from "@/lib/books";
import { getBookPath } from "@/lib/store-helpers";
import { useStore } from "@/components/StoreProvider";

export default function CartPage() {
  const {
    hydrated,
    cartSummary,
    updateCartQty,
    removeFromCart,
  } = useStore();

  const whatsappCartUrl = useMemo(() => {
    const msg = buildCartWhatsAppMessage({
      items: cartSummary.items,
      subtotal: cartSummary.subtotal,
      shippingFee: cartSummary.shippingFee,
      grandTotal: cartSummary.totalBeforeCod,
    });
    return buildWhatsAppUrl(msg);
  }, [
    cartSummary.items,
    cartSummary.subtotal,
    cartSummary.shippingFee,
    cartSummary.totalBeforeCod,
  ]);

  if (!hydrated) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center text-zinc-500">
        Loading your cart...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-600 hover:text-zinc-900 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Continue Shopping</span>
      </Link>

      <div className="flex items-baseline justify-between">
        <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 tracking-tight">
          Shopping Cart
        </h1>
        <span className="text-xs font-semibold text-zinc-500 tabular-nums">
          {cartSummary.items.reduce((s, i) => s + i.qty, 0)} items
        </span>
      </div>

      {cartSummary.items.length === 0 ? (
        <div className="bg-white border border-zinc-200 rounded-3xl p-12 text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-zinc-100 mx-auto flex items-center justify-center text-zinc-500">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-zinc-900">Your cart is currently empty</h2>
          <p className="text-sm text-zinc-500 max-w-md mx-auto">
            Browse our Tafsir, Hadith, Seerah, and Urdu editions to build your parcel.
          </p>
          <Link
            href="/catalogue"
            className="inline-block px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-bold transition"
          >
            Browse Book Catalog
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Cart Items */}
          <div className="lg:col-span-7 space-y-3">
            {/* Delivery across India banner */}
            <div className="bg-white border border-zinc-200 rounded-2xl p-4 flex items-center gap-3 text-xs text-zinc-700">
              <Truck className="w-4 h-4 text-zinc-800 shrink-0" />
              {cartSummary.amountToFreeShipping === 0 ? (
                <span className="font-semibold text-emerald-800">
                  {DELIVERY_LABEL} · Your order qualifies for FREE shipping.
                </span>
              ) : (
                <span>
                  {DELIVERY_LABEL} · Add{" "}
                  <strong className="tabular-nums">
                    {formatINR(cartSummary.amountToFreeShipping)}
                  </strong>{" "}
                  more for FREE shipping.
                </span>
              )}
            </div>

            {cartSummary.items.map(({ book, qty }) => (
              <div
                key={book.id}
                className="bg-white border border-zinc-200 rounded-2xl p-4 flex gap-4 items-start"
              >
                <Link
                  href={getBookPath(book)}
                  className="relative w-20 h-26 rounded-xl overflow-hidden bg-zinc-100 border border-zinc-200 shrink-0"
                >
                  <BookCover
                    title={book.title}
                    author={book.author}
                    coverUrl={book.coverImage}
                    sizes="80px"
                    className="object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={getBookPath(book)}
                      className="font-bold text-sm sm:text-base text-zinc-900 hover:underline line-clamp-2"
                    >
                      {book.title}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeFromCart(book.id)}
                      aria-label={`Remove ${book.title}`}
                      className="p-1.5 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs text-zinc-500">
                    {book.author} · {book.binding}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <div className="inline-flex items-center border border-zinc-300 rounded-xl bg-zinc-50">
                      <button
                        type="button"
                        onClick={() => updateCartQty(book.id, qty - 1)}
                        aria-label="Decrease quantity"
                        className="p-2 text-zinc-700 hover:bg-zinc-200 rounded-l-xl cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-bold tabular-nums">{qty}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(book.id, qty + 1)}
                        aria-label="Increase quantity"
                        className="p-2 text-zinc-700 hover:bg-zinc-200 rounded-r-xl cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right">
                      <div className="text-sm sm:text-base font-black text-zinc-900 tabular-nums">
                        {formatINR(book.price * qty)}
                      </div>
                      <div className="text-[11px] text-zinc-400 line-through tabular-nums">
                        {formatINR(book.mrp * qty)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Order Calculation & WhatsApp Order */}
          <div className="lg:col-span-5 bg-white border border-zinc-200 rounded-2xl p-6 space-y-5 lg:sticky lg:top-28">
            <h2 className="font-bold text-base text-zinc-900 border-b border-zinc-100 pb-3">
              Order Calculation
            </h2>

            <div className="space-y-2.5 text-sm text-zinc-600">
              <div className="flex justify-between">
                <span>Total MRP</span>
                <span className="tabular-nums text-zinc-900 font-medium">
                  {formatINR(cartSummary.mrpTotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Bookstore Discount</span>
                <span className="tabular-nums font-semibold text-emerald-700">
                  −{formatINR(cartSummary.mrpSavings)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Across India</span>
                <span className="tabular-nums font-semibold text-emerald-700">
                  {cartSummary.shippingFee === 0 ? "FREE" : formatINR(cartSummary.shippingFee)}
                </span>
              </div>
              <div className="border-t border-zinc-200 pt-3 flex justify-between items-baseline text-base font-black text-zinc-900">
                <span>Total Payable</span>
                <span className="text-xl tabular-nums">{formatINR(cartSummary.totalBeforeCod)}</span>
              </div>
              <div className="text-xs text-emerald-700 font-semibold">
                You save {formatINR(cartSummary.mrpSavings)} on this order.
              </div>
            </div>

            <div className="space-y-2.5">
              <Link
                href="/checkout"
                className="block w-full py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-sm text-center transition shadow-sm"
              >
                Proceed to Secure Checkout
              </Link>

              <a
                href={whatsappCartUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl border border-emerald-700 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-bold text-sm text-center transition flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Order Cart via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
