"use client";
import { useState } from "react";

export default function LoginPage() {
  const [restId, setRestId] = useState("");
  const [pass, setPass] = useState("");
  const [loggedIn, setLoggedIn] = useState("");
  const [error, setError] = useState("");

  const login = () => {
    if (restId === "REST-101" && pass === "1234") {
      setLoggedIn("Bismillah Biryani House");
      setError("");
    } else if (restId === "ADMIN" && pass === "admin123") {
      setLoggedIn("ADMIN - Sab Restaurants");
      setError("");
    } else {
      setError("Ghalat ID ya Password! Dobara try karo.");
    }
  };

  if (loggedIn) {
    return (
      <div style={{ fontFamily: "Arial", background: "#0F172A", color: "#fff", minHeight: "100vh", padding: "20px" }}>
        <h1>🍽️ Welcome - {loggedIn}</h1>
        <p style={{ color: "#22C55E" }}>● LIVE - Subscription: ACTIVE ✅</p>
        <div style={{ display: "flex", gap: "15px", flexWrap: "wrap", marginTop: "20px" }}>
          <div style={{ background: "#1E293B", padding: "20px", borderRadius: "15px", flex: 1, minWidth: "140px" }}><p>💰 Aaj Ki Sale</p><h2>Rs. 14,700</h2></div>
          <div style={{ background: "#1E293B", padding: "20px", borderRadius: "15px", flex: 1, minWidth: "140px" }}><p>🧾 Orders</p><h2>34</h2></div>
          <div style={{ background: "#1E293B", padding: "20px", borderRadius: "15px", flex: 1, minWidth: "140px" }}><p>🪑 Free Tables</p><h2>3 / 6</h2></div>
        </div>
        <div style={{ background: "#1E293B", padding: "20px", borderRadius: "15px", marginTop: "20px" }}>
          <h3>👨‍🍳 Live Orders</h3>
          <p>• Table 2 - Biryani - Cooking</p>
          <p>• Table 1 - Pizza - New</p>
        </div>
        <button onClick={() => setLoggedIn("")} style={{ marginTop: "20px", background: "#EF4444", color: "#fff", border: "none", padding: "10px 20px", borderRadius: "10px", cursor: "pointer" }}>Logout</button>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "Arial", background: "#0F172A", color: "#fff", minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", padding: "20px" }}>
      <div style={{ background: "#1E293B", padding: "30px", borderRadius: "20px", width: "100%", maxWidth: "380px", textAlign: "center" }}>
        <h1>🍽️ Smart Restaurant</h1>
        <p>Restaurant Login</p>
        <label style={{ display: "block", textAlign: "left", marginTop: "15px", fontSize: "14px" }}>Restaurant ID</label>
        <input value={restId} onChange={(e) => setRestId(e.target.value)} placeholder="REST-101" style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "none", marginTop: "5px", boxSizing: "border-box", color: "#000", background: "#fff", fontSize: "16px" }} />
        <label style={{ display: "block", textAlign: "left", marginTop: "12px", fontSize: "14px" }}>Password</label>
        <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} placeholder="1234" style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "none", marginTop: "5px", boxSizing: "border-box", color: "#000", background: "#fff", fontSize: "16px" }} />
        {error && <p style={{ color: "#F87171" }}>{error}</p>}
        <button onClick={login} style={{ width: "100%", background: "#F97316", color: "#fff", border: "none", padding: "12px", borderRadius: "10px", marginTop: "15px", cursor: "pointer", fontWeight: "bold", fontSize: "16px" }}>Login →</button>
        <p style={{ fontSize: "12px", color: "#94A3B8", marginTop: "15px" }}>Demo: ID = REST-101, Password = 1234<br />Admin: ID = ADMIN, Password = admin123</p>
      </div>
    </div>
  );
}