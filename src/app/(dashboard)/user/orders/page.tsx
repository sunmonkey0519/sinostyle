import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function UserOrdersPage() {
  const session = await auth();
  const userId = session?.user ? (session.user as any).id : null;
  if (!userId) {
    redirect("/login");
  }
  const orders = await prisma.order.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: { items: true },
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-white mb-2">My Orders</h1>
        <p className="text-white/60">Track your order history</p>
      </div>

      <div className="space-y-4">
        {orders.length === 0 ? (
          <div className="bg-[#16213E] rounded-xl p-12 text-center text-white/50">
            <p>No orders yet</p>
            <a href="/collections" className="text-[#D4AF37] hover:underline mt-4 inline-block">
              Start Shopping
            </a>
          </div>
        ) : (
          orders.map((order) => (
            <div key={order.id} className="bg-[#16213E] rounded-xl p-6 border border-white/5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="text-white font-medium">{order.orderNumber}</span>
                  <span className="text-white/50 text-sm ml-4">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    order.status === "delivered" ? "bg-green-500/20 text-green-400" :
                    order.status === "shipped" ? "bg-blue-500/20 text-blue-400" :
                    order.status === "producing" ? "bg-yellow-500/20 text-yellow-400" :
                    order.status === "confirmed" ? "bg-blue-500/20 text-blue-400" :
                    "bg-white/10 text-white/60"
                  }`}>
                    {order.status}
                  </span>
                  <span className="text-[#D4AF37] font-medium">${order.total.toFixed(2)}</span>
                </div>
              </div>
              <div className="text-sm text-white/60">
                {order.items.length} item(s) - {order.items.map(i => i.productName).join(", ")}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}