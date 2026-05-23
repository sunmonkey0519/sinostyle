import { prisma } from "@/lib/db";
import { OrderTable } from "@/components/admin/OrderTable";

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      user: { select: { email: true, firstName: true, lastName: true } },
      items: true,
    },
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-white mb-2">Orders</h1>
        <p className="text-white/60">Manage and track all orders</p>
      </div>

      <OrderTable orders={orders as any} />
    </div>
  );
}