"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Order = {
  id: string;
  orderNumber: string;
};

interface AftersalesFormProps {
  orders: Order[];
}

export function AftersalesForm({ orders }: AftersalesFormProps) {
  const router = useRouter();
  const [form, setForm] = useState({
    orderId: "",
    type: "repair",
    description: "",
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
        body: JSON.stringify({ ...form, type: "aftersale" }),
      });

      if (res.ok) {
        setSuccess(true);
        setTimeout(() => router.push("/user/aftersales"), 2000);
      }
    } catch (error) {
      console.error("Failed to submit aftersales request:", error);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="bg-[#16213E] rounded-xl p-12 text-center border border-white/5">
        <div className="text-4xl mb-4">✓</div>
        <h3 className="text-xl font-medium text-white mb-2">Request Submitted</h3>
        <p className="text-white/60">We will process your request shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-[#16213E] rounded-xl p-6 border border-white/5 space-y-4">
      <h2 className="text-lg font-medium text-white mb-4">Submit After-sales Request</h2>

      <div>
        <label className="block text-sm text-white/60 mb-2">Order</label>
        <select
          value={form.orderId}
          onChange={(e) => setForm((prev) => ({ ...prev, orderId: e.target.value }))}
          required
          className="w-full bg-[#1A1A2E] border border-white/10 rounded-lg px-4 py-3 text-white"
        >
          <option value="">Select an order</option>
          {orders.map((order) => (
            <option key={order.id} value={order.id}>
              {order.orderNumber}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm text-white/60 mb-2">Request Type</label>
        <select
          value={form.type}
          onChange={(e) => setForm((prev) => ({ ...prev, type: e.target.value }))}
          className="w-full bg-[#1A1A2E] border border-white/10 rounded-lg px-4 py-3 text-white"
        >
          <option value="repair">Repair</option>
          <option value="return">Return</option>
          <option value="exchange">Exchange</option>
        </select>
      </div>

      <div>
        <label className="block text-sm text-white/60 mb-2">Description</label>
        <textarea
          value={form.description}
          onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
          required
          rows={4}
          placeholder="Please describe your issue..."
          className="w-full bg-[#1A1A2E] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] transition-colors resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#D4AF37] text-[#1A1A2E] font-medium py-3 rounded-full hover:bg-[#f4d76b] transition-colors disabled:opacity-50"
      >
        {loading ? "Submitting..." : "Submit Request"}
      </button>
    </form>
  );
}