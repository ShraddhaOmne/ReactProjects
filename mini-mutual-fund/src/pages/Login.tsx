// src/pages/LoginPage.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

type FormData = { user_id: string; password: string };

export default function LoginPage() {
  const [form, setForm] = useState<FormData>({ user_id: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    // if (!/^\S+@\S+\.\S+$/.test(form.user_id)) return setError("Enter a valid user_id");
    // if (form.password.length < 6) return setError("Password must be ≥ 6 characters");

    try {
      setLoading(true);
      const res = await fetch("http://localhost:8080/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Invalid credentials");
      navigate("/place-order");
    } catch (err: any) {
      alert("Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">

        <form onSubmit={onSubmit} className="bg-white p-8 rounded-2xl shadow-md w-96">
            {/* {error && (
          <div className="mb-4 rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </div>
        )} */}
            <h1 className="text-2xl font-bold mb-6 text-center">Login</h1>
          <div>
            <input
              id="user_id"
              name="user_id"
              type="user_id"
              placeholder="User ID"
              value={form.user_id}
              onChange={onChange}
              className="w-full p-2 border rounded mb-4"
              required
            />
          </div>

          <div>
            
            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={onChange}
              placeholder="••••••••"
              className="w-full p-2 border rounded mb-4"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
  );
}
