"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("SUPER_ADMIN");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: any) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
      const res = await fetch(`${API}/api/v1/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Login failed");
        setLoading(false);
        return;
      }
      localStorage.setItem("token", data.access_token);
      localStorage.setItem("user", JSON.stringify(data.user));
      const userRole = data.user?.role?.name || role;
      if (userRole === "SUPER_ADMIN" || userRole === "OWNER") router.push("/admin");
      else if (userRole === "MANAGER") router.push("/manager");
      else if (userRole === "WAITER") router.push("/waiter");
      else if (userRole === "KITCHEN") router.push("/kitchen");
      else if (userRole === "CASHIER") router.push("/cashier");
      else router.push("/");
    } catch (err) {
      setError("API se connect nahi ho raha. Check karo API chal rahi hai?");
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "80px auto", padding: 20, border: "1px solid #ddd", borderRadius: 12 }}>
      <h1 style={{ textAlign: "center" }}>Smart Restaurant</h1>
      <p style={{ textAlign: "center" }}>Login to continue</p>
      <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <label>Select Role</label>
        <select value={role} onChange={(e) => setRole(e.target.value)} style={{ padding: 10 }}>
          <option value="SUPER_ADMIN">Admin</option>
          <option value="OWNER">Owner</option>
          <option value="MANAGER">Manager</option>
          <option value="WAITER">Waiter</option>
          <option value="KITCHEN">Kitchen</option>
          <option value="CASHIER">Cashier</option>
        </select>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ padding: 10 }} />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ padding: 10 }} />
        {error && <p style={{ color: "red", fontSize: 14 }}>{error}</p>}
        <button type="submit" disabled={loading} style={{ padding: 12, background: "#111", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer" }}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}