"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Admin");
  const router = useRouter();

  const handleLogin = (e: any) => {
    e.preventDefault();
    alert(`${role} Login Successful!`);
    router.push("/");
  };

  return (
    <div style={{ maxWidth: 400, margin: "80px auto", padding: 20, border: "1px solid #ddd", borderRadius: 12 }}>
      <h1 style={{ textAlign: "center" }}>Smart Restaurant</h1>
      <p style={{ textAlign: "center" }}>Login to continue</p>
      <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <label>Select Role</label>
        <select value={role} onChange={(e) => setRole(e.target.value)} style={{ padding: 10 }}>
          <option>Admin</option>
          <option>Manager</option>
          <option>Waiter</option>
        </select>
        <label>Email</label>
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter email" style={{ padding: 10 }} />
        <label>Password</label>
        <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" style={{ padding: 10 }} />
        <button type="submit" style={{ padding: 12, background: "black", color: "white", borderRadius: 8, cursor: "pointer" }}>
          Login as {role}
        </button>
      </form>
    </div>
  );
}