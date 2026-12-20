"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [id, setId] = useState("");
  const [pass, setPass] = useState("");
  const router = useRouter();

  return (
    <div style={{ minHeight: "100vh", background: "#f6f6f6", display: "flex", justifyContent: "center", alignItems: "center", padding: 20, fontFamily: "sans-serif" }}>
      <div style={{ background: "white", padding: 30, borderRadius: 16, width: "100%", maxWidth: 380, textAlign: "center" }}>
        <h1 style={{ fontSize: 28, fontWeight: 800 }}>Mirza Hotel</h1>
        <p style={{ color: "#666" }}>Login karke andar jayein</p>

        <input placeholder="Login ID" value={id} onChange={(e) => setId(e.target.value)} style={{ width: "100%", padding: 14, borderRadius: 12, border: "1px solid #ddd", marginTop: 20, fontSize: 16, boxSizing: "border-box" }} />
        <input type="password" placeholder="Password" value={pass} onChange={(e) => setPass(e.target.value)} style={{ width: "100%", padding: 14, borderRadius: 12, border: "1px solid #ddd", marginTop: 12, fontSize: 16, boxSizing: "border-box" }} />

        <button onClick={() => router.push("/dashboard")} style={{ width: "100%", background: "black", color: "white", border: "none", padding: 14, borderRadius: 12, fontSize: 17, fontWeight: 700, marginTop: 20 }}>Login</button>

        <p style={{ marginTop: 15, fontSize: 13, color: "#888" }}>Test ke liye kuch bhi likh ke Login dabao</p>
      </div>
    </div>
  );
}