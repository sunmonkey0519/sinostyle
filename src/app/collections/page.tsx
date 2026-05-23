"use client";

import Link from "next/link";
import { useI18n } from "@/i18n";
import { getProductsByCategory } from "@/lib/products";

export default function CollectionsPage() {
  const { language, t } = useI18n();
  const latinProducts = getProductsByCategory("latin");
  const ballroomProducts = getProductsByCategory("ballroom");

  return (
    <div className="min-h-screen bg-[#1A1A2E]">
      {/* Hero */}
      <section className="relative py-20 px-4 bg-gradient-to-b from-[#16213E] to-[#1A1A2E]">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-[#D4AF37] text-sm tracking-[0.2em] uppercase mb-4">SINOSTYLE</p>
          <h1 className="font-serif text-4xl md:text-5xl text-white mb-6">
            {language === "en" ? "Our Collections" : "我们的系列"}
          </h1>
          <p className="text-white/60 max-w-2xl mx-auto">
            {language === "en"
              ? "Discover our range of luxury handcrafted dancewear, from competition-ready Latin dresses to elegant ballroom gowns."
              : "探索我们的奢华手工舞服系列，从比赛级拉丁舞服到优雅的摩登舞裙。"}
          </p>
        </div>
      </section>

      {/* Latin Collection */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-serif text-2xl md:text-3xl text-white">{t.categories.latin}</h2>
              <p className="text-white/50 text-sm mt-2">{t.categories.latinDesc}</p>
            </div>
            <Link
              href="/collections/latin"
              className="text-[#D4AF37] text-sm hover:underline"
            >
              {language === "en" ? "View All →" : "查看全部 →"}
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {latinProducts.map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.slug}`}
                className="group bg-[#16213E] rounded-2xl overflow-hidden border border-white/5 hover:border-[#D4AF37]/30 transition-all duration-300"
              >
                <div className="aspect-[3/4] bg-[#1A1A2E] relative">
                  <div className="absolute inset-0 flex items-center justify-center text-white/20">
                    <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-[#D4AF37] text-[#1A1A2E] text-xs px-2 py-1 rounded">
                    ${product.price}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-white font-medium mb-1 group-hover:text-[#D4AF37] transition-colors">
                    {product.name}
                  </h3>
                  <div className="flex gap-2 mt-2">
                    {product.colors.slice(0, 3).map((color) => (
                      <div
                        key={color.id}
                        className="w-4 h-4 rounded-full border border-white/20"
                        style={{ backgroundColor: color.hex }}
                      />
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Ballroom Collection */}
      <section className="py-16 px-4 bg-[#0f0f1a]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-serif text-2xl md:text-3xl text-white">{t.categories.ballroom}</h2>
              <p className="text-white/50 text-sm mt-2">{t.categories.ballroomDesc}</p>
            </div>
            <Link
              href="/collections/ballroom"
              className="text-[#D4AF37] text-sm hover:underline"
            >
              {language === "en" ? "View All →" : "查看全部 →"}
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ballroomProducts.map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.slug}`}
                className="group bg-[#16213E] rounded-2xl overflow-hidden border border-white/5 hover:border-[#D4AF37]/30 transition-all duration-300"
              >
                <div className="aspect-[3/4] bg-[#1A1A2E] relative">
                  <div className="absolute inset-0 flex items-center justify-center text-white/20">
                    <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-[#D4AF37] text-[#1A1A2E] text-xs px-2 py-1 rounded">
                    ${product.price}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-white font-medium mb-1 group-hover:text-[#D4AF37] transition-colors">
                    {product.name}
                  </h3>
                  <div className="flex gap-2 mt-2">
                    {product.colors.slice(0, 3).map((color) => (
                      <div
                        key={color.id}
                        className="w-4 h-4 rounded-full border border-white/20"
                        style={{ backgroundColor: color.hex }}
                      />
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Custom CTA */}
      <section className="py-16 px-4 bg-gradient-to-r from-[#D4AF37]/10 via-[#1A1A2E] to-[#D4AF37]/10">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="font-serif text-2xl md:text-3xl text-white mb-4">
            {language === "en" ? "Looking for Something Unique?" : "寻找独特的款式？"}
          </h3>
          <p className="text-white/60 mb-8">
            {language === "en"
              ? "Our expert tailors can create a bespoke dancewear piece tailored exactly to your measurements and style preferences."
              : "我们的专业裁缝可以根据您的尺寸和风格偏好量身打造独特的舞服。"}
          </p>
          <Link
            href="/custom"
            className="inline-block px-8 py-3 bg-[#D4AF37] text-[#1A1A2E] font-medium rounded-full hover:bg-[#f4d76b] transition-colors"
          >
            {language === "en" ? "Start Custom Design" : "开始定制设计"}
          </Link>
        </div>
      </section>
    </div>
  );
}