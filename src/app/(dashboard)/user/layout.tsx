"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

const userNav = [
  { href: "/user", label: "Dashboard", labelZh: "个人中心", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
  { href: "/user/orders", label: "My Orders", labelZh: "我的订单", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 7h3m-6-4l-3 3m0 0l-3-3m3 3V4" },
  { href: "/user/aftersales", label: "After-sales", labelZh: "售后申请", icon: "M18.364 5.636l-3 3m0 0l-3-3m3 3H5m3 14a9 9 0 110-18 9 9 0 010 18z" },
  { href: "/user/feedback", label: "Feedback", labelZh: "意见反馈", icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" },
];

export default function UserLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#1A1A2E] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0f0f1a] border-r border-white/10 flex-shrink-0">
        <div className="p-6 border-b border-white/10">
          <h2 className="font-serif text-xl text-[#D4AF37]">My Account</h2>
        </div>
        <nav className="py-4">
          {userNav.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/user" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-6 py-3 text-sm transition-colors ${
                  isActive ? "bg-[#D4AF37]/10 text-[#D4AF37]" : "text-white/60 hover:text-white hover:bg-white/5"
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                </svg>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto p-6 border-t border-white/10 space-y-2">
          <Link href="/" className="block text-sm text-white/40 hover:text-[#D4AF37] transition-colors">
            ← Back to Store
          </Link>
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="text-sm text-white/40 hover:text-red-400 transition-colors"
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}