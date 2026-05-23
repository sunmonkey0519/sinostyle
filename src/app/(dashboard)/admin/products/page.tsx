import { prisma } from "@/lib/db";
import { ProductTable } from "@/components/admin/ProductTable";

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl text-white mb-2">Products</h1>
          <p className="text-white/60">Manage your product catalog</p>
        </div>
        <a
          href="/admin/products/new"
          className="bg-[#D4AF37] text-[#1A1A2E] font-medium px-4 py-2 rounded-full hover:bg-[#f4d76b] transition-colors text-sm"
        >
          + Add Product
        </a>
      </div>

      <ProductTable products={products} />
    </div>
  );
}