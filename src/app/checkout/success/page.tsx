"use client";

import Link from "next/link";
import { useI18n } from "@/i18n";

export default function CheckoutSuccessPage() {
  const { language } = useI18n();
  const isZh = language === "zh";

  return (
    <div className="min-h-screen bg-[#1A1A2E] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        {/* Success Icon */}
        <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
          <svg className="w-12 h-12 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        {/* Title */}
        <h1 className="font-serif text-3xl text-white mb-4">
          {isZh ? "谢谢您！" : "Thank You!"}
        </h1>
        <p className="text-white/60 mb-8">
          {isZh
            ? "您的订单已成功提交。我们将很快发送包含订单详情的电子邮件确认。"
            : "Your order has been placed successfully. We'll send you an email confirmation with your order details shortly."}
        </p>

        {/* Order Info */}
        <div className="bg-[#16213E] rounded-2xl p-6 border border-white/5 mb-8">
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-white/60">{isZh ? "订单号" : "Order Number"}</span>
              <span className="text-white font-medium">#SIN{Date.now().toString().slice(-8)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/60">{isZh ? "预计送达" : "Estimated Delivery"}</span>
              <span className="text-white">{isZh ? "21-30 个工作日" : "21-30 business days"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/60">{isZh ? "生产周期" : "Production Time"}</span>
              <span className="text-white">{isZh ? "14-21 天" : "14-21 days"}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-4">
          <Link
            href="/collections"
            className="block w-full bg-[#D4AF37] text-[#1A1A2E] font-medium py-3 rounded-full hover:bg-[#f4d76b] transition-colors"
          >
            {isZh ? "继续购物" : "Continue Shopping"}
          </Link>
          <Link
            href="/"
            className="block text-white/50 hover:text-white transition-colors"
          >
            {isZh ? "返回首页" : "Return to Home"}
          </Link>
        </div>

        {/* Support Note */}
        <p className="text-white/30 text-xs mt-12">
          {isZh ? "对订单有疑问？请联系我们 support@sinostyle.com" : "Questions about your order? Contact us at support@sinostyle.com"}
        </p>
      </div>
    </div>
  );
}