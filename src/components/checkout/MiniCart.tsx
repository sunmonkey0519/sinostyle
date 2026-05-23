"use client";

import { useState } from "react";
import { useCart } from "@/hooks/useCart";
import Link from "next/link";
import { useI18n } from "@/i18n";

export function MiniCart() {
  const { cart, removeItem, updateQuantity, itemCount } = useCart();
  const { language } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const isZh = language === "zh";

  return (
    <>
      {/* Cart Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="relative p-2 text-white/80 hover:text-[#D4AF37] transition-colors flex-shrink-0"
        aria-label="Open cart"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
        {itemCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[20px] h-5 bg-[#D4AF37] text-[#1A1A2E] text-xs rounded-full flex items-center justify-center font-medium px-1">
            {itemCount}
          </span>
        )}
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-50"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Cart Slide-out */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-[#1A1A2E] border-l border-white/10 z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <h2 className="font-serif text-xl text-white">
            {isZh ? `您的购物车 (${itemCount})` : `Your Cart (${itemCount})`}
          </h2>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 text-white/50 hover:text-white transition-colors"
            aria-label="Close cart"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Cart Items */}
        <div className="p-6 overflow-y-auto h-[calc(100vh-180px)]">
          {cart.items.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-white/50">{isZh ? "您的购物车是空的" : "Your cart is empty"}</p>
              <Link
                href="/collections"
                onClick={() => setIsOpen(false)}
                className="text-[#D4AF37] hover:underline mt-4 inline-block"
              >
                {isZh ? "继续购物" : "Continue Shopping"}
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {cart.items.map((item) => (
                <div key={item.productId} className="flex gap-4">
                  {/* Product Image Placeholder */}
                  <div className="w-20 h-24 bg-[#16213E] rounded-lg flex-shrink-0" />

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-medium truncate">{item.productId}</h3>
                    <p className="text-white/50 text-sm">
                      {item.selectedColor} / {item.selectedSize}
                    </p>
                    <p className="text-[#D4AF37] mt-1">${item.price}</p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3 mt-2">
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:border-white/50 transition-colors"
                      >
                        -
                      </button>
                      <span className="text-white text-sm w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:border-white/50 transition-colors"
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeItem(item.productId)}
                        className="ml-auto text-white/30 hover:text-red-400 transition-colors"
                        aria-label="Remove item"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-[#0f0f1a] border-t border-white/10">
          <div className="flex items-center justify-between mb-4">
            <span className="text-white/60">{isZh ? "小计" : "Subtotal"}</span>
            <span className="text-xl font-medium text-white">${cart.subtotal.toFixed(2)}</span>
          </div>
          <Link
            href="/checkout"
            onClick={() => setIsOpen(false)}
            className="block w-full bg-[#D4AF37] text-[#1A1A2E] font-medium py-3 rounded-full text-center hover:bg-[#f4d76b] transition-colors"
          >
            {isZh ? "去结账" : "Proceed to Checkout"}
          </Link>
          <button
            onClick={() => setIsOpen(false)}
            className="block w-full text-center text-white/50 text-sm mt-3 hover:text-white transition-colors"
          >
            {isZh ? "继续购物" : "Continue Shopping"}
          </button>
        </div>
      </div>
    </>
  );
}