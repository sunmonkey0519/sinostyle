"use client";

import { useState } from "react";

type Feedback = {
  id: string;
  email: string;
  type: string;
  subject: string | null;
  message: string;
  status: string;
  reply: string | null;
  createdAt: Date;
  user: { email: string; firstName: string; lastName: string } | null;
};

interface FeedbackTableProps {
  feedbacks: Feedback[];
}

const statusOptions = ["pending", "in_progress", "resolved"];

export function FeedbackTable({ feedbacks }: FeedbackTableProps) {
  const [localFeedbacks, setLocalFeedbacks] = useState(feedbacks);
  const [selectedFeedback, setSelectedFeedback] = useState<Feedback | null>(null);

  const updateStatus = async (id: string, status: string) => {
    try {
      await fetch(`/api/admin/feedback/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      setLocalFeedbacks((prev) =>
        prev.map((f) => (f.id === id ? { ...f, status } : f))
      );
    } catch (error) {
      console.error("Failed to update feedback status:", error);
    }
  };

  const getTypeBadge = (type: string) => {
    const badges: Record<string, { bg: string; text: string }> = {
      general: { bg: "bg-white/10", text: "text-white/60" },
      aftersale: { bg: "bg-orange-500/20", text: "text-orange-400" },
      suggestion: { bg: "bg-blue-500/20", text: "text-blue-400" },
      bug: { bg: "bg-red-500/20", text: "text-red-400" },
    };
    return badges[type] || badges.general;
  };

  return (
    <div className="bg-[#16213E] rounded-xl border border-white/5 overflow-hidden">
      <table className="w-full">
        <thead className="bg-[#0f0f1a]">
          <tr className="text-left text-sm text-white/50">
            <th className="px-6 py-4">Type</th>
            <th className="px-6 py-4">Subject</th>
            <th className="px-6 py-4">Customer</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4">Date</th>
            <th className="px-6 py-4">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {localFeedbacks.map((feedback) => {
            const badge = getTypeBadge(feedback.type);
            return (
              <tr key={feedback.id} className="text-sm text-white">
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs ${badge.bg} ${badge.text}`}>
                    {feedback.type}
                  </span>
                </td>
                <td className="px-6 py-4 text-white/60">
                  {feedback.subject || feedback.message.slice(0, 30) + "..."}
                </td>
                <td className="px-6 py-4 text-white/60 text-xs">
                  {feedback.user?.email || feedback.email}
                </td>
                <td className="px-6 py-4">
                  <select
                    value={feedback.status}
                    onChange={(e) => updateStatus(feedback.id, e.target.value)}
                    className="bg-[#1A1A2E] border border-white/10 rounded px-2 py-1 text-xs"
                  >
                    {statusOptions.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </td>
                <td className="px-6 py-4 text-white/50">
                  {new Date(feedback.createdAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => setSelectedFeedback(feedback)}
                    className="text-[#D4AF37] hover:text-[#f4d76b] text-sm"
                  >
                    View
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {localFeedbacks.length === 0 && (
        <div className="p-12 text-center text-white/50">No feedback yet</div>
      )}

      {/* Modal */}
      {selectedFeedback && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-[#16213E] rounded-2xl p-6 max-w-lg w-full border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-white">Feedback Details</h3>
              <button onClick={() => setSelectedFeedback(null)} className="text-white/50 hover:text-white">
                ✕
              </button>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-white/50">Type:</span>
                <span className="text-white">{selectedFeedback.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">From:</span>
                <span className="text-white">{selectedFeedback.email}</span>
              </div>
              {selectedFeedback.subject && (
                <div className="flex justify-between">
                  <span className="text-white/50">Subject:</span>
                  <span className="text-white">{selectedFeedback.subject}</span>
                </div>
              )}
              <div>
                <span className="text-white/50">Message:</span>
                <p className="text-white mt-1">{selectedFeedback.message}</p>
              </div>
              {selectedFeedback.reply && (
                <div>
                  <span className="text-white/50">Reply:</span>
                  <p className="text-[#D4AF37] mt-1">{selectedFeedback.reply}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}