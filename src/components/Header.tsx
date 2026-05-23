"use client";

import { MiniCart } from "./checkout/MiniCart";
import { useI18n } from "@/i18n";

export function Header() {
  const { language, toggleLanguage } = useI18n();

  return (
    <header className="sticky top-0 z-50 bg-[#1A1A2E]/95 backdrop-blur-sm border-b border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="text-2xl md:text-3xl font-serif text-[#D4AF37] tracking-wider group-hover:text-[#f4d76b] transition-colors">
                SINOSTYLE
              </div>
              <div className="text-xs text-[#D4AF37]/70 tracking-widest hidden sm:block">
                LUXURY DANCEWEAR
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="/collections/latin"
              className="text-sm text-white/80 hover:text-[#D4AF37] transition-colors tracking-wide"
            >
              {language === "en" ? "Latin" : "拉丁舞"}
            </a>
            <a
              href="/collections/ballroom"
              className="text-sm text-white/80 hover:text-[#D4AF37] transition-colors tracking-wide"
            >
              {language === "en" ? "Ballroom" : "摩登舞"}
            </a>
            <a
              href="/custom"
              className="text-sm text-white/80 hover:text-[#D4AF37] transition-colors tracking-wide"
            >
              {language === "en" ? "Custom" : "定制"}
            </a>
            <a
              href="/about"
              className="text-sm text-white/80 hover:text-[#D4AF37] transition-colors tracking-wide"
            >
              {language === "en" ? "About" : "关于我们"}
            </a>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* Language Toggle */}
            <button
              type="button"
              onClick={toggleLanguage}
              className="text-xs sm:text-sm text-white/60 hover:text-[#D4AF37] transition-colors tracking-wider whitespace-nowrap min-w-[60px]"
              aria-label="Toggle language"
            >
              {language === "en" ? "EN 中" : "中 EN"}
            </button>

            {/* Mini Cart */}
            <MiniCart />

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="md:hidden p-2 text-white/80 hover:text-[#D4AF37] transition-colors"
              aria-label="Open menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}