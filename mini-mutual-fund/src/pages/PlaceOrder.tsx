// src/pages/PlaceOrderPage.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Order } from "../types/order";

export default function PlaceOrderPage() {
    const [order, setOrder] = useState<Order>({ scheme_code: "", trans_type: "B", amount: 0, status: "PLACED" });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    function onChange(e: React.ChangeEvent<HTMLInputElement>) {
        const { name, value } = e.target;
        setOrder((o) => ({ ...o, [name]: name === "amount" ? Number(value) : value }));
    }

    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError(null);

        if (!order.scheme_code) return setError("Scheme code is required");
        if (order.amount <= 0) return setError("Amount must be greater than 0");

        try {
            setLoading(true);
            const res = await fetch("http://localhost:8080/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(order),
            });
            if (!res.ok) throw new Error("Failed to place order");

            navigate("/order-book");
        } catch (err: any) {
            setError(err.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex h-screen items-center justify-center bg-gray-50">
            <>
                <form onSubmit={onSubmit} className="bg-white p-8 rounded-2xl shadow-md w-96">
                    <h1 className="text-3xl font-bold text-center mb-6">Place Order</h1>

                    {error && (
                        <div className="mb-4 rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700">
                            {error}
                        </div>
                    )}
                    <div>

                        <input
                            id="scheme_code"
                            name="scheme_code"
                            value={order.scheme_code}
                            onChange={onChange}
                            placeholder="Scheme Code"
                            className="w-full p-2 border rounded mb-4"
                            required
                        />
                    </div>
                    <div>
                        <select
                            value={order.trans_type}
                            // onChange={e => setSide(e.target.value as "BUY" | "SELL")}
                            className="w-full p-2 border rounded mb-4">
                            <option value="B">BUY</option>
                            <option value="S">SELL</option>
                        </select>
                    </div>
                    <div>

                        <input
                            id="amount"
                            name="amount"
                            type="number"
                            value={order.amount}
                            onChange={onChange}
                            placeholder="Amount (₹)"
                            min={1}
                            className="w-full p-2 border rounded mb-4"
                            required
                        />
                    </div>
                    <div></div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
                    >
                        {loading ? "Placing..." : "Place Order"}
                    </button>
                </form>
            </>
        </div>

    );
}
