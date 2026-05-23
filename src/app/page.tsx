"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useI18n } from "@/i18n";

export default function Home() {
  const { language, toggleLanguage, t } = useI18n();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section with Video Background */}
      <section className="relative flex flex-col items-center justify-center min-h-[85vh] px-4 py-20 text-center overflow-hidden">
        {/* Video/Image Background */}
        <div className="absolute inset-0 z-0">
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A2E]/90 via-[#16213E]/80 to-[#1A1A2E]/95 z-10" />

          {/* Decorative elements that replace video */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-[100px] animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#D4AF37]/10 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '1s' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#D4AF37]/3 rounded-full blur-[120px]" />

            {/* Floating particles */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-[#D4AF37]/40 rounded-full"
                style={{
                  left: `${15 + i * 15}%`,
                  top: `${20 + (i % 3) * 25}%`,
                }}
                animate={{
                  y: [0, -30, 0],
                  opacity: [0.2, 0.6, 0.2],
                }}
                transition={{
                  duration: 3 + i * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>
        </div>

        {/* Language Toggle in Hero */}
        <div className="absolute top-4 right-4 z-30">
          <button
            onClick={toggleLanguage}
            className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/70 hover:text-[#D4AF37] transition-colors text-sm"
          >
            {language === "en" ? "中文" : "EN"}
          </button>
        </div>

        {/* Hero Content */}
        <div className="relative z-20 max-w-4xl mx-auto">
          {/* Subtitle */}
          <motion.p
            className="text-[#D4AF37] text-sm tracking-[0.3em] uppercase mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {language === "en" ? "Luxury Dancewear" : "奢华舞服"}
          </motion.p>

          {/* Main Title */}
          <motion.h1
            className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            {language === "en" ? (
              <>
                Dance with Passion,{" "}
                <motion.span
                  className="text-[#D4AF37]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                >
                  Shine with SINOSTYLE
                </motion.span>
              </>
            ) : (
              <>
                {t.hero.title}
                <motion.span
                  className="text-[#D4AF37]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                >
                  {t.hero.titleAccent}
                </motion.span>
              </>
            )}
          </motion.h1>

          {/* Description */}
          <motion.p
            className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          >
            {t.hero.subtitle}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/collections"
                className="block w-full sm:w-auto px-8 py-4 bg-[#D4AF37] text-[#1A1A2E] font-medium rounded-full hover:bg-[#f4d76b] transition-all duration-300 shadow-lg shadow-[#D4AF37]/30"
              >
                {t.hero.ctaShop}
              </Link>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/custom"
                className="block w-full sm:w-auto px-8 py-4 border-2 border-[#D4AF37] text-[#D4AF37] font-medium rounded-full hover:bg-[#D4AF37]/10 transition-all duration-300"
              >
                {t.hero.ctaCustom}
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 border-2 border-[#D4AF37]/40 rounded-full flex justify-center pt-2"
          >
            <div className="w-1 h-2 bg-[#D4AF37]/60 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Categories Section */}
      <section className="py-24 px-4 bg-[#16213E]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-[#D4AF37] text-sm tracking-[0.2em] uppercase mb-4">
              {t.categories.title}
            </h2>
            <h3 className="font-serif text-3xl md:text-4xl text-white">
              {language === "en" ? "Explore Our Range" : "探索我们的系列"}
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Latin */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0 }}
            >
              <Link
                href="/collections/latin"
                className="group relative flex flex-col justify-end overflow-hidden rounded-2xl aspect-[3/4] bg-[#1A1A2E] border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-all duration-500 p-8"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E] via-transparent to-transparent" />
                <div className="absolute inset-0 bg-[#D4AF37]/5 group-hover:bg-[#D4AF37]/15 transition-colors duration-500" />
                <div className="relative z-10">
                  <p className="text-[#D4AF37] text-xs tracking-widest uppercase mb-2">{language === "en" ? "Collection" : "系列"}</p>
                  <h4 className="font-serif text-2xl text-white mb-2">{t.categories.latin}</h4>
                  <p className="text-white/50 text-sm">{t.categories.latinDesc}</p>
                </div>
              </Link>
            </motion.div>

            {/* Ballroom */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <Link
                href="/collections/ballroom"
                className="group relative flex flex-col justify-end overflow-hidden rounded-2xl aspect-[3/4] bg-[#1A1A2E] border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-all duration-500 p-8"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E] via-transparent to-transparent" />
                <div className="absolute inset-0 bg-[#D4AF37]/5 group-hover:bg-[#D4AF37]/15 transition-colors duration-500" />
                <div className="relative z-10">
                  <p className="text-[#D4AF37] text-xs tracking-widest uppercase mb-2">{language === "en" ? "Collection" : "系列"}</p>
                  <h4 className="font-serif text-2xl text-white mb-2">{t.categories.ballroom}</h4>
                  <p className="text-white/50 text-sm">{t.categories.ballroomDesc}</p>
                </div>
              </Link>
            </motion.div>

            {/* Custom */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Link
                href="/custom"
                className="group relative flex flex-col justify-end overflow-hidden rounded-2xl aspect-[3/4] bg-gradient-to-br from-[#D4AF37]/20 to-[#1A1A2E] border border-[#D4AF37]/40 hover:border-[#D4AF37] transition-all duration-500 p-8"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E] via-transparent to-transparent" />
                <div className="relative z-10">
                  <p className="text-[#D4AF37] text-xs tracking-widest uppercase mb-2">{language === "en" ? "Service" : "服务"}</p>
                  <h4 className="font-serif text-2xl text-white mb-2">{t.categories.custom}</h4>
                  <p className="text-white/50 text-sm">{t.categories.customDesc}</p>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Badges Section */}
      <section className="py-20 px-4 bg-[#0f0f1a] border-y border-[#D4AF37]/10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
          >
            {/* Factory Direct */}
            <motion.div
              className="text-center group"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 flex items-center justify-center border border-[#D4AF37]/20 group-hover:border-[#D4AF37]/40 transition-colors">
                <svg className="w-9 h-9 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h5 className="text-white font-medium mb-2">{t.features.factory}</h5>
              <p className="text-white/40 text-sm">{t.features.factoryDesc}</p>
            </motion.div>

            {/* Global Shipping */}
            <motion.div
              className="text-center group"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 flex items-center justify-center border border-[#D4AF37]/20 group-hover:border-[#D4AF37]/40 transition-colors">
                <svg className="w-9 h-9 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h5 className="text-white font-medium mb-2">{t.features.shipping}</h5>
              <p className="text-white/40 text-sm">{t.features.shippingDesc}</p>
            </motion.div>

            {/* Handmade Custom */}
            <motion.div
              className="text-center group"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 flex items-center justify-center border border-[#D4AF37]/20 group-hover:border-[#D4AF37]/40 transition-colors">
                <svg className="w-9 h-9 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h5 className="text-white font-medium mb-2">{t.features.handmade}</h5>
              <p className="text-white/40 text-sm">{t.features.handmadeDesc}</p>
            </motion.div>

            {/* Perfect Fit */}
            <motion.div
              className="text-center group"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 flex items-center justify-center border border-[#D4AF37]/20 group-hover:border-[#D4AF37]/40 transition-colors">
                <svg className="w-9 h-9 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h5 className="text-white font-medium mb-2">{t.features.measurement}</h5>
              <p className="text-white/40 text-sm">{t.features.measurementDesc}</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Social Media + CTA Section */}
      <section className="py-24 px-4 bg-gradient-to-b from-[#16213E] to-[#1A1A2E]">
        <div className="max-w-4xl mx-auto text-center">
          {/* Social Media Links */}
          <motion.div
            className="flex items-center justify-center gap-6 mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <a
              href="https://instagram.com/sinostyle"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#D4AF37] hover:border-[#D4AF37]/40 transition-all duration-300"
              aria-label="Instagram"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a
              href="https://tiktok.com/@sinostyle"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#D4AF37] hover:border-[#D4AF37]/40 transition-all duration-300"
              aria-label="TikTok"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
              </svg>
            </a>
            <a
              href="https://youtube.com/@sinostyle"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#D4AF37] hover:border-[#D4AF37]/40 transition-all duration-300"
              aria-label="YouTube"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
          </motion.div>

          {/* CTA Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="font-serif text-3xl md:text-4xl text-white mb-6">
              {language === "en" ? "Ready to Create Your Perfect Dress?" : "准备好打造您的完美舞服了吗？"}
            </h3>
            <p className="text-white/60 mb-10 max-w-xl mx-auto">
              {language === "en"
                ? "Our expert tailors will bring your vision to life with precision and care. 21-30 days from measurement to delivery."
                : "我们的专业裁缝将精心将您的愿景变为现实。从量体到交付只需21-30天。"}
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/custom"
                className="inline-block px-10 py-4 bg-[#D4AF37] text-[#1A1A2E] font-medium rounded-full hover:bg-[#f4d76b] transition-all duration-300 shadow-lg shadow-[#D4AF37]/30"
              >
                {language === "en" ? "Start Your Custom Dress" : "开始定制您的舞服"}
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}