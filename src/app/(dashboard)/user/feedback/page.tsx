import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { FeedbackForm } from "@/components/user/FeedbackForm";

export default async function UserFeedbackPage() {
  const session = await auth();
  const userId = session?.user ? (session.user as any).id : null;
  if (!userId) {
    redirect("/login");
  }

  const feedbacks = await prisma.feedback.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-white mb-2">Feedback</h1>
        <p className="text-white/60">Share your thoughts or report issues</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <FeedbackForm />

        {/* Feedback History */}
        <div className="bg-[#16213E] rounded-xl p-6 border border-white/5">
          <h2 className="text-lg font-medium text-white mb-4">Your Feedback</h2>
          {feedbacks.length === 0 ? (
            <p className="text-white/50 text-sm">No feedback submitted yet.</p>
          ) : (
            <div className="space-y-4">
              {feedbacks.map((fb: any) => (
                <div key={fb.id} className="border-b border-white/5 pb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`px-2 py-1 rounded text-xs ${
                      fb.type === "aftersale" ? "bg-orange-500/20 text-orange-400" :
                      fb.type === "suggestion" ? "bg-blue-500/20 text-blue-400" :
                      fb.type === "bug" ? "bg-red-500/20 text-red-400" :
                      "bg-white/10 text-white/60"
                    }`}>
                      {fb.type}
                    </span>
                    <span className={`px-2 py-1 rounded text-xs ${
                      fb.status === "resolved" ? "bg-green-500/20 text-green-400" :
                      fb.status === "in_progress" ? "bg-yellow-500/20 text-yellow-400" :
                      "bg-white/10 text-white/60"
                    }`}>
                      {fb.status}
                    </span>
                  </div>
                  <p className="text-white text-sm">{fb.message}</p>
                  <p className="text-white/50 text-xs mt-1">
                    {new Date(fb.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}