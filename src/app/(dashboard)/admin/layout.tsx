"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const adminNav = [
  { href: "/admin", label: "Dashboard", labelZh: "概览" },
  { href: "/admin/products", label: "Products", labelZh: "产品管理" },
  { href: "/admin/orders", label: "Orders", labelZh: "订单管理" },
  { href: "/admin/feedback", label: "Feedback", labelZh: "反馈追踪" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#1A1A2E] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0f0f1a] border-r border-white/10 flex-shrink-0">
        <div className="p-6 border-b border-white/10">
          <h2 className="font-serif text-xl text-[#D4AF37]">Admin Panel</h2>
        </div>
        <nav className="py-4">
          {adminNav.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center px-6 py-3 text-sm transition-colors ${
                  isActive ? "bg-[#D4AF37]/10 text-[#D4AF37] border-r-2 border-[#D4AF37]" : "text-white/60 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto p-6 border-t border-white/10">
          <Link href="/" className="text-sm text-white/40 hover:text-[#D4AF37] transition-colors">
            ← Back to Store
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}