"use client";

import { useState } from "react";
import Link from "next/link";

type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  active: boolean;
  category: { name: string };
};

interface ProductTableProps {
  products: Product[];
}

export function ProductTable({ products }: ProductTableProps) {
  const [localProducts, setLocalProducts] = useState(products);

  const toggleActive = async (id: string, currentActive: boolean) => {
    try {
      await fetch(`/api/admin/products/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ active: !currentActive }),
      });
      setLocalProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, active: !currentActive } : p))
      );
    } catch (error) {
      console.error("Failed to toggle product status:", error);
    }
  };

  return (
    <div className="bg-[#16213E] rounded-xl border border-white/5 overflow-hidden">
      <table className="w-full">
        <thead className="bg-[#0f0f1a]">
          <tr className="text-left text-sm text-white/50">
            <th className="px-6 py-4">Product</th>
            <th className="px-6 py-4">Price</th>
            <th className="px-6 py-4">Category</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {localProducts.map((product) => (
            <tr key={product.id} className="text-sm text-white">
              <td className="px-6 py-4">
                <Link href={`/product/${product.slug}`} className="hover:text-[#D4AF37]">
                  {product.name}
                </Link>
              </td>
              <td className="px-6 py-4">${product.price}</td>
              <td className="px-6 py-4 text-white/60">{product.category.name}</td>
              <td className="px-6 py-4">
                <button
                  onClick={() => toggleActive(product.id, product.active)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    product.active
                      ? "bg-green-500/20 text-green-400 hover:bg-green-500/30"
                      : "bg-red-500/20 text-red-400 hover:bg-red-500/30"
                  }`}
                >
                  {product.active ? "Active" : "Inactive"}
                </button>
              </td>
              <td className="px-6 py-4">
                <Link
                  href={`/admin/products/${product.id}`}
                  className="text-[#D4AF37] hover:text-[#f4d76b] text-sm"
                >
                  Edit
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {localProducts.length === 0 && (
        <div className="p-12 text-center text-white/50">
          No products found. Add your first product to get started.
        </div>
      )}
    </div>
  );
}