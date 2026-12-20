"use client";
import { useState } from "react";
import Link from "next/link";

export default function Dashboard() {
  return (
    <div style={{ background: "#f6f6f6", minHeight: "100vh", padding: 20, fontFamily: "sans-serif" }}>
      <h1 style={{ fontSize: 28, fontWeight: 800 }}>Mirza Hotel - Dashboard</h1>
      <p style={{ color: "#666" }}>Aaj ki report</p>

      <div style={{ display: "flex", gap: 15, marginTop: 20, flexWrap: "wrap" }}>
        <div style={{ background: "white", padding: 20, borderRadius: 12, flex: 1, minWidth: 140 }}>
          <p>Aaj ki Sale</p>
          <h2>Rs. 128,450</h2>
        </div>
        <div style={{ background: "white", padding: 20, borderRadius: 12, flex: 1, minWidth: 140 }}>
          <p>Total Orders</p>
          <h2>86</h2>
        </div>
        <div style={{ background: "white", padding: 20, borderRadius: 12, flex: 1, minWidth: 140 }}>
          <p>Total Tables</p>
          <h2>24 / 30</h2>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 15, marginTop: 20 }}>
        <Link href="/menu" style={{ background: "#16a34a", color: "white", padding: 30, borderRadius: 12, textAlign: "center", fontSize: 20, fontWeight: 700, textDecoration: "none" }}>🍽️ Menu</Link>
        <Link href="/orders" style={{ background: "black", color: "white", padding: 30, borderRadius: 12, textAlign: "center", fontSize: 20, fontWeight: 700, textDecoration: "none" }}>🧾 Orders</Link>
        <Link href="/dashboard" style={{ background: "white", color: "black", padding: 30, borderRadius: 12, textAlign: "center", fontSize: 20, fontWeight: 700, textDecoration: "none", border: "1px solid #ddd" }}>🪑 Tables</Link>
        <Link href="/dashboard" style={{ background: "white", color: "black", padding: 30, borderRadius: 12, textAlign: "center", fontSize: 20, fontWeight: 700, textDecoration: "none", border: "1px solid #ddd" }}>⚙️ Settings</Link>
      </div>

      <div style={{ background: "white", padding: 20, borderRadius: 12, marginTop: 20 }}>
        <h3>Recent Orders</h3>
        <p>Table 4 - Biryani x 2 - Rs. 700 - Completed</p>
        <p>Table 7 - Karahi x 1 - Rs. 1450 - Preparing</p>
        <p>Table 2 - Chai x 4 - Rs. 600 - Bill Pending</p>
      </div>
    </div>
  );
}