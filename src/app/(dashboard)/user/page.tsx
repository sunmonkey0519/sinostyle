import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function UserDashboard() {
  const session = await auth();
  const userId = session?.user ? (session.user as any).id : null;
  if (!userId) {
    redirect("/login");
  }
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { email: true, firstName: true, lastName: true, createdAt: true },
  });

  const orderCount = await prisma.order.count({ where: { userId } });
  const pendingFeedback = await prisma.feedback.count({
    where: { userId, status: { not: "resolved" } },
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-white mb-2">
          Welcome, {user?.firstName || user?.email?.split("@")[0]}!
        </h1>
        <p className="text-white/60">Manage your account and orders</p>
      </div>

      {/* User Info */}
      <div className="bg-[#16213E] rounded-xl p-6 border border-white/5 mb-8">
        <h2 className="text-lg font-medium text-white mb-4">Account Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-white/50">Email:</span>
            <span className="text-white ml-2">{user?.email}</span>
          </div>
          <div>
            <span className="text-white/50">Name:</span>
            <span className="text-white ml-2">
              {user?.firstName} {user?.lastName}
            </span>
          </div>
          <div>
            <span className="text-white/50">Member Since:</span>
            <span className="text-white ml-2">
              {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "-"}
            </span>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          href="/user/orders"
          className="bg-[#16213E] rounded-xl p-6 border border-white/5 hover:border-[#D4AF37]/30 transition-colors"
        >
          <div className="text-3xl font-medium text-[#D4AF37] mb-2">{orderCount}</div>
          <div className="text-white/60 text-sm">My Orders</div>
        </Link>
        <Link
          href="/user/aftersales"
          className="bg-[#16213E] rounded-xl p-6 border border-white/5 hover:border-[#D4AF37]/30 transition-colors"
        >
          <div className="text-lg font-medium text-white mb-2">After-sales</div>
          <div className="text-white/60 text-sm">Request repairs or returns</div>
        </Link>
        <Link
          href="/user/feedback"
          className="bg-[#16213E] rounded-xl p-6 border border-white/5 hover:border-[#D4AF37]/30 transition-colors"
        >
          <div className="text-lg font-medium text-white mb-2">Feedback</div>
          <div className="text-white/60 text-sm">
            {pendingFeedback > 0 ? `${pendingFeedback} pending` : "Share your thoughts"}
          </div>
        </Link>
      </div>
    </div>
  );
}