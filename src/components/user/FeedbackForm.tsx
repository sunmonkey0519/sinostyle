"use client";

import { useState } from "react";

export function FeedbackForm() {
  const [form, setForm] = useState({
    type: "suggestion",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/user/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setSuccess(true);
        setForm({ type: "suggestion", subject: "", message: "" });
      }
    } catch (error) {
      console.error("Failed to submit feedback:", error);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="bg-[#16213E] rounded-xl p-12 text-center border border-white/5">
        <div className="text-4xl mb-4">✓</div>
        <h3 className="text-xl font-medium text-white mb-2">Thank You!</h3>
        <p className="text-white/60">Your feedback has been submitted.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-[#16213E] rounded-xl p-6 border border-white/5 space-y-4">
      <h2 className="text-lg font-medium text-white mb-4">Submit Feedback</h2>

      <div>
        <label className="block text-sm text-white/60 mb-2">Type</label>
        <select
          value={form.type}
          onChange={(e) => setForm((prev) => ({ ...prev, type: e.target.value }))}
          className="w-full bg-[#1A1A2E] border border-white/10 rounded-lg px-4 py-3 text-white"
        >
          <option value="suggestion">Suggestion</option>
          <option value="general">General</option>
          <option value="bug">Bug Report</option>
        </select>
      </div>

      <div>
        <label className="block text-sm text-white/60 mb-2">Subject (optional)</label>
        <input
          type="text"
          value={form.subject}
          onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
          placeholder="Brief summary"
          className="w-full bg-[#1A1A2E] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] transition-colors"
        />
      </div>

      <div>
        <label className="block text-sm text-white/60 mb-2">Message</label>
        <textarea
          value={form.message}
          onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
          required
          rows={4}
          placeholder="Your feedback..."
          className="w-full bg-[#1A1A2E] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] transition-colors resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#D4AF37] text-[#1A1A2E] font-medium py-3 rounded-full hover:bg-[#f4d76b] transition-colors disabled:opacity-50"
      >
        {loading ? "Submitting..." : "Submit Feedback"}
      </button>
    </form>
  );
}