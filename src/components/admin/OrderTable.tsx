"use client";

import { useState } from "react";

type Order = {
  id: string;
  orderNumber: string;
  email: string;
  total: number;
  status: string;
  paymentStatus: string;
  createdAt: Date;
  user: { email: string; firstName: string; lastName: string } | null;
  items: { quantity: number }[];
};

interface OrderTableProps {
  orders: Order[];
}

const statusOptions = ["pending", "confirmed", "producing", "shipped", "delivered", "cancelled"];

export function OrderTable({ orders }: OrderTableProps) {
  const [localOrders, setLocalOrders] = useState(orders);

  const updateStatus = async (id: string, status: string) => {
    try {
      await fetch(`/api/admin/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      setLocalOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, status } : o))
      );
    } catch (error) {
      console.error("Failed to update order status:", error);
    }
  };

  return (
    <div className="bg-[#16213E] rounded-xl border border-white/5 overflow-hidden">
      <table className="w-full">
        <thead className="bg-[#0f0f1a]">
          <tr className="text-left text-sm text-white/50">
            <th className="px-6 py-4">Order #</th>
            <th className="px-6 py-4">Customer</th>
            <th className="px-6 py-4">Items</th>
            <th className="px-6 py-4">Total</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4">Date</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {localOrders.map((order) => (
            <tr key={order.id} className="text-sm text-white">
              <td className="px-6 py-4 font-medium">{order.orderNumber}</td>
              <td className="px-6 py-4">
                <div className="text-white/60 text-xs">{order.email}</div>
              </td>
              <td className="px-6 py-4">
                {order.items.reduce((sum, item) => sum + item.quantity, 0)} items
              </td>
              <td className="px-6 py-4">${order.total.toFixed(2)}</td>
              <td className="px-6 py-4">
                <select
                  value={order.status}
                  onChange={(e) => updateStatus(order.id, e.target.value)}
                  className="bg-[#1A1A2E] border border-white/10 rounded px-2 py-1 text-xs"
                >
                  {statusOptions.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </td>
              <td className="px-6 py-4 text-white/50">
                {new Date(order.createdAt).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {localOrders.length === 0 && (
        <div className="p-12 text-center text-white/50">No orders yet</div>
      )}
    </div>
  );
}