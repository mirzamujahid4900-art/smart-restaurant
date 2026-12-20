"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [id, setId] = useState("");
  const [pass, setPass] = useState("");
  const [msg, setMsg] = useState("");
  const router = useRouter();

  function doLogin() {
    // 1. Super Admin - Sirf tum
    if (id === "admin" && pass === "admin123") {
      localStorage.setItem("currentUser", JSON.stringify({ name: "Super Admin", role: "SuperAdmin", hotel: "ALL" }));
      router.push("/admin");
      return;
    }
    // 2. Hotel wali ID - Jo Super Admin ne banai hogi
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const found: any = users.find((x: any) => x.id === id && x.pass === pass);
    if (found) {
      localStorage.setItem("currentUser", JSON.stringify(found));
      router.push("/dashboard");
    } else {
      setMsg("Galat ID ya Password! Super Admin se ID lo");
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f6f6f6", display: "flex", justifyContent: "center", alignItems: "center" }}>
      <div style={{ background: "white", padding: 30, borderRadius: 16, width: "100%", maxWidth: 380 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800 }}>Mirza Hotel</h1>
        <p style={{ color: "#666" }}>Login karke andar jayein</p>
        <input placeholder="Login ID" value={id} onChange={(e) => setId(e.target.value)} style={{ width: "100%", padding: 12, margin: "6px 0", border: "2px solid #ddd", borderRadius: 8, boxSizing: "border-box" }} />
        <input type="password" placeholder="Password" value={pass} onChange={(e) => setPass(e.target.value)} style={{ width: "100%", padding: 12, margin: "6px 0", border: "2px solid #ddd", borderRadius: 8, boxSizing: "border-box" }} />
        <button onClick={doLogin} style={{ width: "100%", padding: 14, background: "black", color: "white", border: 0, borderRadius: 8, fontWeight: 800 }}>LOGIN</button>
        <p style={{ marginTop: 15, fontSize: 13, color: "red" }}>{msg}</p>
      </div>
    </div>
  );
}