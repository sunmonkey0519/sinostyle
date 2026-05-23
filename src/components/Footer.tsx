"use client";

import { useI18n } from "@/i18n";

export function Footer() {
  const { language } = useI18n();
  const isZh = language === "zh";

  return (
    <footer className="bg-[#0f0f1a] border-t border-[#D4AF37]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <div className="text-2xl font-serif text-[#D4AF37] tracking-wider mb-4">
              SINOSTYLE
            </div>
            <p className="text-sm text-white/50 leading-relaxed">
              {isZh
                ? "为挑剔的专业舞者打造的奢华手工舞服。每一件设计都在舞台上熠熠生辉。"
                : "Luxury handcrafted dancewear for the discerning professional. Custom designs that shine on every stage."}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-medium text-[#D4AF37] uppercase tracking-wider mb-4">
              {isZh ? "快速链接" : "Quick Links"}
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="/collections/latin" className="text-sm text-white/60 hover:text-[#D4AF37] transition-colors">
                  {isZh ? "拉丁舞服" : "Latin Dancewear"}
                </a>
              </li>
              <li>
                <a href="/collections/ballroom" className="text-sm text-white/60 hover:text-[#D4AF37] transition-colors">
                  {isZh ? "摩登舞裙" : "Ballroom Dresses"}
                </a>
              </li>
              <li>
                <a href="/custom" className="text-sm text-white/60 hover:text-[#D4AF37] transition-colors">
                  {isZh ? "定制设计" : "Custom Design"}
                </a>
              </li>
              <li>
                <a href="/size-guide" className="text-sm text-white/60 hover:text-[#D4AF37] transition-colors">
                  {isZh ? "尺寸指南" : "Size Guide"}
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-sm font-medium text-[#D4AF37] uppercase tracking-wider mb-4">
              {isZh ? "客户服务" : "Customer Service"}
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="/shipping" className="text-sm text-white/60 hover:text-[#D4AF37] transition-colors">
                  {isZh ? "配送信息" : "Shipping Info"}
                </a>
              </li>
              <li>
                <a href="/returns" className="text-sm text-white/60 hover:text-[#D4AF37] transition-colors">
                  {isZh ? "退换货" : "Returns & Exchanges"}
                </a>
              </li>
              <li>
                <a href="/contact" className="text-sm text-white/60 hover:text-[#D4AF37] transition-colors">
                  {isZh ? "联系我们" : "Contact Us"}
                </a>
              </li>
              <li>
                <a href="/faq" className="text-sm text-white/60 hover:text-[#D4AF37] transition-colors">
                  {isZh ? "常见问题" : "FAQ"}
                </a>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h4 className="text-sm font-medium text-[#D4AF37] uppercase tracking-wider mb-4">
              {isZh ? "关注我们" : "Follow Us"}
            </h4>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 hover:text-[#D4AF37] transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 hover:text-[#D4AF37] transition-colors"
                aria-label="TikTok"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 hover:text-[#D4AF37] transition-colors"
                aria-label="YouTube"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-white/40">
              {isZh ? "© 2024 诗诺俊. 保留所有权利。" : "© 2024 SINOSTYLE. All rights reserved."}
            </p>
            <div className="flex gap-6 text-xs text-white/40">
              <a href="/privacy" className="hover:text-[#D4AF37] transition-colors">
                {isZh ? "隐私政策" : "Privacy Policy"}
              </a>
              <a href="/terms" className="hover:text-[#D4AF37] transition-colors">
                {isZh ? "服务条款" : "Terms of Service"}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}