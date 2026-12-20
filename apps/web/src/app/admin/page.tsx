"use client";
import { useState } from "react";

export default function SuperAdminPage() {
  const [users, setUsers] = useState([
    { name: "Ali Hassan", role: "Hotel Manager", active: true },
    { name: "Fatima Noor", role: "Front Desk", active: true },
    { name: "Ahmed Raza", role: "Waiter", active: false },
  ]);

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "sans-serif", background: "#f6f6f6" }}>
      {/* Sidebar */}
      <div style={{ width: 220, background: "#1e3a8a", color: "white", padding: 20 }}>
        <h2>Mirza Hotel</h2>
        <p style={{ fontSize: 12, opacity: 0.7 }}>Super Admin</p>
        <p style={{ marginTop: 30 }}>📊 Dashboard</p>
        <p>👥 Users</p>
        <p>🏨 Hotels</p>
        <p>🍽️ Menu</p>
        <p>🧾 Orders</p>
        <p>💳 Payments</p>
        <p>⚙️ Settings</p>
      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: 20 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800 }}>Super Admin Dashboard</h1>

        <div style={{ display: "flex", gap: 15, marginTop: 20, flexWrap: "wrap" }}>
          <div style={{ background: "white", padding: 20, borderRadius: 12, flex: 1, minWidth: 140 }}><p>Total Revenue</p><h2>Rs. 1,245,000</h2></div>
          <div style={{ background: "white", padding: 20, borderRadius: 12, flex: 1, minWidth: 140 }}><p>Total Hotels</p><h2>12</h2></div>
          <div style={{ background: "white", padding: 20, borderRadius: 12, flex: 1, minWidth: 140 }}><p>Staff Users</p><h2>28</h2></div>
        </div>

        <div style={{ background: "white", padding: 20, borderRadius: 12, marginTop: 20 }}>
          <h3>Hotels</h3>
          <p>🏨 Mirza Hotel - Lala Musa - Active ✅</p>
          <p>🏨 Mirza Hotel 2 - Gujrat - Active ✅</p>
          <button style={{ background: "#16a34a", color: "white", border: "none", padding: "10px 20px", borderRadius: 8, fontWeight: 700, marginTop: 10 }}>+ Add New Hotel</button>
        </div>

        <div style={{ background: "white", padding: 20, borderRadius: 12, marginTop: 20 }}>
          <h3>Staff Users</h3>
          {users.map((u, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #eee" }}>
              <span>{u.name} - {u.role}</span>
              <button
                onClick={() => {
                  const copy = [...users];
                  copy[i].active = !copy[i].active;
                  setUsers(copy);
                }}
                style={{ background: u.active ? "#16a34a" : "#dc2626", color: "white", border: "none", padding: "6px 14px", borderRadius: 20, fontWeight: 700 }}
              >
                {u.active ? "ON" : "OFF"}
              </button>
            </div>
          ))}
          <button style={{ background: "black", color: "white", border: "none", padding: "10px 20px", borderRadius: 8, fontWeight: 700, marginTop: 15 }}>+ Add New User</button>
        </div>
      </div>
    </div>
  );
}