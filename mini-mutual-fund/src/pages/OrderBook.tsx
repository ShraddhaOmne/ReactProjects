// src/pages/OrderBookPage.tsx
import { useEffect, useState } from "react";
import type { Order } from "../types/order";
import { useNavigate } from "react-router-dom";

export default function OrderBookPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchOrders() {
      try {
        setLoading(true);
        const res = await fetch("http://localhost:8080/orders");
        if (!res.ok) throw new Error("Failed to fetch orders");
        const data: Order[] = await res.json();
        setOrders(data);
      } catch (err: any) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    }
    fetchOrders();
  }, []);

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">Order Book</h2>

      {error && (
        <div className="mb-4 rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-center">Loading...</p>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white shadow rounded-2xl">
              <thead>
                <tr className="bg-gray-100 text-left">
                  <th className="py-2 px-4">Scheme Code</th>
                  <th className="py-2 px-4">Transaction Type</th>
                  <th className="py-2 px-4">Amount</th>
                  <th className="py-2 px-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o, idx) => (
                  <tr key={idx} className="border-t">{/* <- fixed */}
                    <td className="py-2 px-4">{o.scheme_code}</td>
                    <td className="py-2 px-4">{o.trans_type}</td>
                    <td className="py-2 px-4">₹{o.amount}</td>
                    <td className="py-2 px-4">{o.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Centered Back button */}
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => navigate("/place-order")}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-b-md"
            >
              <span aria-hidden>←</span> Back
            </button>
          </div>
        </>
      )}
    </div>
  );
}
