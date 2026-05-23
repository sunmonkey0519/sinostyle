import { prisma } from "@/lib/db";
import { FeedbackTable } from "@/components/admin/FeedbackTable";

export default async function AdminFeedbackPage() {
  const feedbacks = await prisma.feedback.findMany({
    orderBy: { createdAt: "desc" },
    include: { user: { select: { email: true, firstName: true, lastName: true } } },
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-white mb-2">Feedback</h1>
        <p className="text-white/60">Track and manage customer feedback</p>
      </div>

      <FeedbackTable feedbacks={feedbacks as any} />
    </div>
  );
}