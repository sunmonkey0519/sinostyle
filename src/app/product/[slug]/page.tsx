"use client";

import { use, useState } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MediaWall } from "@/components/product/MediaWall";
import { SizeSelector, ColorSelector } from "@/components/product/SKUselectors";
import { MeasurementForm } from "@/components/product/MeasurementForm";
import { getProductBySlug } from "@/lib/products";
import { useCart } from "@/hooks/useCart";
import { useI18n } from "@/i18n";

const DEFAULT_MEASUREMENT_FIELDS = [
  { id: "bust", label: "Bust", labelZh: "胸围", placeholder: "Measure around fullest part", placeholderZh: "测量最丰满处", unit: "cm", required: true },
  { id: "waist", label: "Waist", labelZh: "腰围", placeholder: "Measure around natural waist", placeholderZh: "测量自然腰围处", unit: "cm", required: true },
  { id: "hips", label: "Hips", labelZh: "臀围", placeholder: "Measure around fullest part", placeholderZh: "测量最丰满处", unit: "cm", required: true },
  { id: "shoulder", label: "Shoulder Width", labelZh: "肩宽", placeholder: "From shoulder point to shoulder point", placeholderZh: "从肩点到肩点", unit: "cm", required: true },
  { id: "armLength", label: "Arm Length", labelZh: "臂长", placeholder: "From shoulder to wrist", placeholderZh: "从肩到手腕", unit: "cm", required: false },
  { id: "height", label: "Height", labelZh: "身高", placeholder: "Your height without shoes", placeholderZh: "您的身高（不穿鞋）", unit: "cm", required: true },
  { id: "weight", label: "Weight", labelZh: "体重", placeholder: "Your weight", placeholderZh: "您的体重", unit: "kg", required: false },
];

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default function ProductPage({ params }: ProductPageProps) {
  const { slug } = use(params);
  const product = getProductBySlug(slug);
  const { addItem } = useCart();
  const { language, t } = useI18n();

  const [selectedColor, setSelectedColor] = useState(product?.colors[0]?.id || "");
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0]?.id || "");
  const [selectedMeasurements, setSelectedMeasurements] = useState<Record<string, string>>({});
  const [isAdding, setIsAdding] = useState(false);
  const [showMeasurements, setShowMeasurements] = useState(false);

  if (!product) {
    notFound();
  }

  const measurementFields = product.measurementFields || DEFAULT_MEASUREMENT_FIELDS;

  const handleAddToCart = () => {
    setIsAdding(true);
    addItem({
      productId: product.name,
      quantity: 1,
      selectedColor: product.colors.find(c => c.id === selectedColor)?.name || selectedColor,
      selectedSize: product.sizes.find(s => s.id === selectedSize)?.name || selectedSize,
      customMeasurements: Object.keys(selectedMeasurements).length > 0 ? selectedMeasurements : undefined,
      price: product.price,
    });
    setTimeout(() => setIsAdding(false), 800);
  };

  const isZh = language === "zh";

  return (
    <div className="min-h-screen bg-[#1A1A2E]">
      {/* Breadcrumb */}
      <nav className="max-w-7xl mx-auto px-4 py-4">
        <ol className="flex items-center gap-2 text-sm text-white/50">
          <li><Link href="/" className="hover:text-[#D4AF37]">{isZh ? "首页" : "Home"}</Link></li>
          <li>/</li>
          <li><Link href="/collections" className="hover:text-[#D4AF37]">{isZh ? "系列" : "Collections"}</Link></li>
          <li>/</li>
          <li><Link href={`/collections/${product.category}`} className="hover:text-[#D4AF37] capitalize">{product.category}</Link></li>
          <li>/</li>
          <li className="text-white">{product.name}</li>
        </ol>
      </nav>

      {/* Product Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Media */}
          <div className="lg:sticky lg:top-24">
            <MediaWall images={product.images} video={product.video} productName={product.name} />
          </div>

          {/* Right Column - Product Info */}
          <div className="space-y-8">
            {/* Title & Price */}
            <div>
              <p className="text-[#D4AF37] text-sm tracking-wider uppercase mb-2">
                {product.category === "latin" ? (isZh ? "拉丁舞系列" : "Latin Collection") : (isZh ? "摩登舞系列" : "Ballroom Collection")}
              </p>
              <h1 className="font-serif text-3xl md:text-4xl text-white mb-4">{product.name}</h1>
              <div className="flex items-center gap-4">
                <span className="text-2xl font-medium text-[#D4AF37]">${product.price}</span>
                <span className="text-white/40 text-sm">USD</span>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-white">{isZh ? "描述" : "Description"}</h3>
              <p className="text-white/60 leading-relaxed">{product.description}</p>
            </div>

            {/* Materials */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-white">{isZh ? "材质与保养" : "Materials & Care"}</h3>
              <p className="text-white/60 leading-relaxed">{product.materials}</p>
            </div>

            {/* SKU Selectors */}
            <div className="space-y-6 border-t border-white/10 pt-8">
              <ColorSelector colors={product.colors} selectedColor={selectedColor} onSelect={setSelectedColor} />
              <SizeSelector sizes={product.sizes} selectedSize={selectedSize} onSelect={setSelectedSize} />
            </div>

            {/* Measurement Form Toggle */}
            <div className="border-t border-white/10 pt-8">
              <button
                type="button"
                onClick={() => setShowMeasurements(!showMeasurements)}
                className="flex items-center justify-between w-full cursor-pointer list-none"
              >
                <span className="text-lg font-medium text-white">{isZh ? "定制尺寸" : "Custom Measurements"}</span>
                <span className="text-[#D4AF37] transition-transform" style={{ transform: showMeasurements ? "rotate(180deg)" : "none" }}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>
              {showMeasurements && (
                <div className="mt-6">
                  <MeasurementForm
                    fields={measurementFields}
                    onSubmit={setSelectedMeasurements}
                    isCustom={product.isCustom}
                  />
                </div>
              )}
            </div>

            {/* Add to Cart */}
            <div className="border-t border-white/10 pt-8 space-y-4">
              <button
                onClick={handleAddToCart}
                className="w-full bg-[#D4AF37] text-[#1A1A2E] font-medium py-4 rounded-full hover:bg-[#f4d76b] transition-colors text-lg disabled:opacity-70"
              >
                {isAdding ? (isZh ? "已添加！" : "Added!") : (isZh ? "加入购物车" : "Add to Cart")}
              </button>
              <p className="text-center text-white/40 text-sm">
                {isZh
                  ? "订单满$500免运费 • 21-30天生产周期"
                  : "Free shipping on orders over $500 • 21-30 days production"}
              </p>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="text-center p-4 bg-[#16213E] rounded-xl">
                <svg className="w-8 h-8 mx-auto mb-2 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
                <p className="text-xs text-white/60">{t.features.factory}</p>
              </div>
              <div className="text-center p-4 bg-[#16213E] rounded-xl">
                <svg className="w-8 h-8 mx-auto mb-2 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <p className="text-xs text-white/60">{t.features.measurement}</p>
              </div>
              <div className="text-center p-4 bg-[#16213E] rounded-xl">
                <svg className="w-8 h-8 mx-auto mb-2 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-xs text-white/60">{t.features.shipping}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Fixed Add to Cart Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#0f0f1a]/95 backdrop-blur-sm border-t border-white/10 p-4 lg:hidden">
        <div className="flex items-center justify-between gap-4">
          <div>
            <span className="text-xl font-medium text-[#D4AF37]">${product.price}</span>
            <span className="text-white/40 text-sm ml-2">USD</span>
          </div>
          <button onClick={handleAddToCart} className="flex-1 bg-[#D4AF37] text-[#1A1A2E] font-medium py-3 rounded-full disabled:opacity-70">
            {isAdding ? "✓" : (isZh ? "加入购物车" : "Add to Cart")}
          </button>
        </div>
      </div>

      {/* Spacer for mobile fixed bar */}
      <div className="h-24 lg:hidden" />
    </div>
  );
}