"use client";

import { useState } from "react";
import type { MeasurementField } from "@/types/product";

interface MeasurementFormProps {
  fields: MeasurementField[];
  onSubmit: (measurements: Record<string, string>) => void;
  isCustom?: boolean;
}

export function MeasurementForm({ fields, onSubmit, isCustom = false }: MeasurementFormProps) {
  const [measurements, setMeasurements] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (id: string, value: string) => {
    setMeasurements((prev) => ({ ...prev, [id]: value }));
    if (errors[id]) {
      setErrors((prev) => ({ ...prev, [id]: "" }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    fields.forEach((field) => {
      if (field.required && !measurements[field.id]?.trim()) {
        newErrors[field.id] = `${field.label} is required`;
      }
      if (measurements[field.id] && isNaN(Number(measurements[field.id]))) {
        newErrors[field.id] = "Please enter a valid number";
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(measurements);
      setIsSubmitted(true);
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-xl p-6 text-center">
        <svg className="w-12 h-12 mx-auto mb-4 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
        </svg>
        <h4 className="text-white font-medium mb-2">Measurements Recorded</h4>
        <p className="text-white/50 text-sm">Your custom measurements have been saved.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium text-white">Custom Measurements</h3>
        {isCustom && (
          <span className="text-xs bg-[#D4AF37]/20 text-[#D4AF37] px-3 py-1 rounded-full">
            Required for custom orders
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {fields.map((field) => (
          <div key={field.id} className="space-y-1">
            <label htmlFor={field.id} className="text-sm text-white/70">
              {field.label}
              {field.required && <span className="text-[#D4AF37] ml-1">*</span>}
            </label>
            <div className="relative">
              <input
                type="text"
                id={field.id}
                name={field.id}
                placeholder={field.placeholder}
                value={measurements[field.id] || ""}
                onChange={(e) => handleChange(field.id, e.target.value)}
                className={`w-full bg-[#16213E] border ${
                  errors[field.id] ? "border-red-500" : "border-[#D4AF37]/20"
                } rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] transition-colors`}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 text-sm">
                {field.unit}
              </span>
            </div>
            {errors[field.id] && (
              <p className="text-red-400 text-xs">{errors[field.id]}</p>
            )}
          </div>
        ))}
      </div>

      <button
        type="submit"
        className="w-full bg-[#D4AF37] text-[#1A1A2E] font-medium py-3 rounded-lg hover:bg-[#f4d76b] transition-colors"
      >
        Save Measurements
      </button>
    </form>
  );
}