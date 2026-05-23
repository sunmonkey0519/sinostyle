import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";

export default async function AdminDashboard() {
  const session = await auth();
  const userName = (session?.user as any)?.email?.split("@")[0] || "Admin";

  const [productCount, orderCount, userCount] = await Promise.all([
    prisma.product.count(),
    prisma.order.count(),
    prisma.user.count(),
  ]);

  const recentOrders = await prisma.order.findMany({
    take: 5,
    orderBy: { createdAt: "desc" },
    include: { user: { select: { email: true, firstName: true, lastName: true } } },
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-white mb-2">Dashboard</h1>
        <p className="text-white/60">Welcome back, {userName}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-[#16213E] rounded-xl p-6 border border-white/5">
          <p className="text-white/50 text-sm mb-2">Total Products</p>
          <p className="text-3xl font-medium text-[#D4AF37]">{productCount}</p>
        </div>
        <div className="bg-[#16213E] rounded-xl p-6 border border-white/5">
          <p className="text-white/50 text-sm mb-2">Total Orders</p>
          <p className="text-3xl font-medium text-[#D4AF37]">{orderCount}</p>
        </div>
        <div className="bg-[#16213E] rounded-xl p-6 border border-white/5">
          <p className="text-white/50 text-sm mb-2">Total Users</p>
          <p className="text-3xl font-medium text-[#D4AF37]">{userCount}</p>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-[#16213E] rounded-xl p-6 border border-white/5">
        <h2 className="text-lg font-medium text-white mb-4">Recent Orders</h2>
        {recentOrders.length === 0 ? (
          <p className="text-white/50">No orders yet</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-white/50 border-b border-white/10">
                  <th className="pb-3">Order #</th>
                  <th className="pb-3">Customer</th>
                  <th className="pb-3">Total</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3">Date</th>
                </tr>
              </thead>
              <tbody className="text-sm text-white">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-white/5">
                    <td className="py-3">{order.orderNumber}</td>
                    <td className="py-3">
                      {order.user?.firstName} {order.user?.lastName || order.email}
                    </td>
                    <td className="py-3">${order.total.toFixed(2)}</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded text-xs ${
                        order.status === "delivered" ? "bg-green-500/20 text-green-400" :
                        order.status === "shipped" ? "bg-blue-500/20 text-blue-400" :
                        order.status === "producing" ? "bg-yellow-500/20 text-yellow-400" :
                        "bg-white/10 text-white/60"
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="py-3 text-white/50">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}