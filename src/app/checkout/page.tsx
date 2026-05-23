"use client";

import { useState } from "react";
import { useCart } from "@/hooks/useCart";
import { useI18n } from "@/i18n";

const COUNTRIES = [
  { code: "US", name: "United States", nameZh: "美国" },
  { code: "CA", name: "Canada", nameZh: "加拿大" },
  { code: "GB", name: "United Kingdom", nameZh: "英国" },
  { code: "AU", name: "Australia", nameZh: "澳大利亚" },
];

export default function CheckoutPage() {
  const { cart } = useCart();
  const { language } = useI18n();
  const [isProcessing, setIsProcessing] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "US",
  });

  const isZh = language === "zh";
  const shippingCost = formData.country === "US" ? 15 : 35;
  const taxRate = 0.08;
  const taxAmount = (cart.subtotal - discount) * taxRate;
  const total = cart.subtotal - discount + shippingCost + taxAmount;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === "SINOSTYLE20") {
      setDiscount(cart.subtotal * 0.2);
    } else {
      setDiscount(0);
      alert(isZh ? "无效的优惠码" : "Invalid coupon code");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.items,
          shippingAddress: formData,
          currency: "usd",
        }),
      });

      const { url } = await response.json();

      if (url) {
        window.location.href = url;
      } else {
        throw new Error("No checkout URL returned");
      }
    } catch (error) {
      console.error("Checkout error:", error);
      alert(isZh ? "结账初始化失败，请重试。" : "Failed to initiate checkout. Please try again.");
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#1A1A2E] py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="font-serif text-3xl text-white text-center mb-8">
          {isZh ? "结账" : "Checkout"}
        </h1>

        {cart.items.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-white/50 text-lg">{isZh ? "您的购物车是空的" : "Your cart is empty"}</p>
            <a href="/collections" className="text-[#D4AF37] hover:underline mt-4 inline-block">
              {isZh ? "继续购物" : "Continue Shopping"}
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Column - Form */}
            <div className="space-y-8">
              {/* Contact */}
              <div className="bg-[#16213E] rounded-2xl p-6 border border-white/5">
                <h2 className="text-lg font-medium text-white mb-4">{isZh ? "联系方式" : "Contact"}</h2>
                <input
                  type="email"
                  name="email"
                  placeholder={isZh ? "电子邮箱" : "Email address"}
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-[#1A1A2E] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] transition-colors"
                />
              </div>

              {/* Shipping Address */}
              <div className="bg-[#16213E] rounded-2xl p-6 border border-white/5">
                <h2 className="text-lg font-medium text-white mb-4">{isZh ? "收货地址" : "Shipping Address"}</h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="firstName"
                      placeholder={isZh ? "名" : "First name"}
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className="bg-[#1A1A2E] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] transition-colors"
                    />
                    <input
                      type="text"
                      name="lastName"
                      placeholder={isZh ? "姓" : "Last name"}
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className="bg-[#1A1A2E] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] transition-colors"
                    />
                  </div>
                  <input
                    type="text"
                    name="address"
                    placeholder={isZh ? "街道地址" : "Street address"}
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-[#1A1A2E] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] transition-colors"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="city"
                      placeholder={isZh ? "城市" : "City"}
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                      className="bg-[#1A1A2E] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] transition-colors"
                    />
                    <input
                      type="text"
                      name="state"
                      placeholder={isZh ? "州/省" : "State/Province"}
                      value={formData.state}
                      onChange={handleInputChange}
                      className="bg-[#1A1A2E] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] transition-colors"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="zip"
                      placeholder={isZh ? "邮政编码" : "ZIP/Postal code"}
                      value={formData.zip}
                      onChange={handleInputChange}
                      required
                      className="bg-[#1A1A2E] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] transition-colors"
                    />
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      className="bg-[#1A1A2E] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                    >
                      {COUNTRIES.map((country) => (
                        <option key={country.code} value={country.code}>
                          {isZh ? country.nameZh : country.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Coupon Code */}
              <div className="bg-[#16213E] rounded-2xl p-6 border border-white/5">
                <h2 className="text-lg font-medium text-white mb-4">{isZh ? "优惠码" : "Coupon Code"}</h2>
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder={isZh ? "输入优惠码" : "Enter coupon code"}
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-1 bg-[#1A1A2E] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] transition-colors"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="px-6 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors"
                  >
                    {isZh ? "应用" : "Apply"}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-[#D4AF37] text-[#1A1A2E] font-medium py-4 rounded-full hover:bg-[#f4d76b] transition-colors text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? (isZh ? "处理中..." : "Processing...") : `${isZh ? "支付" : "Pay"} $${total.toFixed(2)}`}
              </button>

              <p className="text-center text-white/40 text-sm">
                {isZh ? "由 Stripe 提供安全支付" : "Secure checkout powered by Stripe"}
              </p>
            </div>

            {/* Right Column - Order Summary */}
            <div className="lg:sticky lg:top-24">
              <div className="bg-[#16213E] rounded-2xl p-6 border border-white/5">
                <h2 className="text-lg font-medium text-white mb-6">{isZh ? "订单摘要" : "Order Summary"}</h2>

                {/* Items */}
                <div className="space-y-4 mb-6">
                  {cart.items.map((item) => (
                    <div key={item.productId} className="flex gap-4">
                      <div className="w-16 h-20 bg-[#1A1A2E] rounded-lg flex-shrink-0" />
                      <div className="flex-1">
                        <h3 className="text-white text-sm font-medium">{item.productId}</h3>
                        <p className="text-white/50 text-xs">
                          {item.selectedColor} / {item.selectedSize}
                          {item.quantity > 1 && ` × ${item.quantity}`}
                        </p>
                      </div>
                      <p className="text-white text-sm">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="space-y-3 border-t border-white/10 pt-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/60">{isZh ? "小计" : "Subtotal"}</span>
                    <span className="text-white">${cart.subtotal.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-green-400">{isZh ? "折扣" : "Discount"}</span>
                      <span className="text-green-400">-${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm">
                    <span className="text-white/60">{isZh ? "运费" : "Shipping"}</span>
                    <span className="text-white">${shippingCost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/60">{isZh ? "税 (估算)" : "Tax (est.)"}</span>
                    <span className="text-white">${taxAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-medium pt-3 border-t border-white/10">
                    <span className="text-white">{isZh ? "总计" : "Total"}</span>
                    <span className="text-[#D4AF37]">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}