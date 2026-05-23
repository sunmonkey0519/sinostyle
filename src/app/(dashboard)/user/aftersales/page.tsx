import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { AftersalesForm } from "@/components/user/AftersalesForm";

export default async function AftersalesPage() {
  const session = await auth();
  const userId = session?.user ? (session.user as any).id : null;
  if (!userId) {
    redirect("/login");
  }

  const orders = await prisma.order.findMany({
    where: { userId },
    select: { id: true, orderNumber: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-white mb-2">After-sales Service</h1>
        <p className="text-white/60">Request repairs, returns, or exchanges</p>
      </div>

      {orders.length === 0 ? (
        <div className="bg-[#16213E] rounded-xl p-12 text-center text-white/50 border border-white/5">
          <p>You need to have an order before submitting an aftersales request.</p>
          <a href="/collections" className="text-[#D4AF37] hover:underline mt-4 inline-block">
            Start Shopping
          </a>
        </div>
      ) : (
        <AftersalesForm orders={orders} />
      )}
    </div>
  );
}