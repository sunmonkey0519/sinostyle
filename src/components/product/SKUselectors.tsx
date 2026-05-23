"use client";

import { useState } from "react";
import type { ProductSize, ProductColor } from "@/types/product";

interface SizeSelectorProps {
  sizes: ProductSize[];
  selectedSize: string;
  onSelect: (sizeId: string) => void;
}

export function SizeSelector({ sizes, selectedSize, onSelect }: SizeSelectorProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-white/70">Size</span>
        <button className="text-xs text-[#D4AF37] hover:underline">Size Guide</button>
      </div>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => (
          <button
            key={size.id}
            onClick={() => onSelect(size.id)}
            disabled={!size.inStock}
            className={`min-w-[48px] px-3 py-2 rounded-lg border text-sm font-medium transition-all ${
              !size.inStock
                ? "border-white/10 text-white/30 cursor-not-allowed line-through"
                : selectedSize === size.id
                ? "border-[#D4AF37] bg-[#D4AF37]/20 text-[#D4AF37]"
                : "border-white/20 text-white/70 hover:border-white/50 hover:text-white"
            }`}
          >
            {size.name}
          </button>
        ))}
      </div>
    </div>
  );
}

interface ColorSelectorProps {
  colors: ProductColor[];
  selectedColor: string;
  onSelect: (colorId: string) => void;
}

export function ColorSelector({ colors, selectedColor, onSelect }: ColorSelectorProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-white/70">Color: {colors.find((c) => c.id === selectedColor)?.name}</span>
      </div>
      <div className="flex gap-3">
        {colors.map((color) => (
          <button
            key={color.id}
            onClick={() => onSelect(color.id)}
            className={`w-10 h-10 rounded-full border-2 transition-all ${
              selectedColor === color.id
                ? "border-[#D4AF37] ring-2 ring-[#D4AF37]/30"
                : "border-transparent hover:ring-2 hover:ring-white/20"
            }`}
            style={{ backgroundColor: color.hex }}
            title={color.name}
            aria-label={`Select ${color.name} color`}
          />
        ))}
      </div>
    </div>
  );
}