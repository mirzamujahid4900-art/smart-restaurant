"use client";
import { useState, useEffect } from "react";

export default function DashboardPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [menu, setMenu] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    setOrders(JSON.parse(localStorage.getItem("orders") || "[]"));
    setMenu(JSON.parse(localStorage.getItem("menu") || "[]"));
    setUsers(JSON.parse(localStorage.getItem("users") || "[]"));
  }, []);

  const totalSale = orders.reduce((s: number, x: any) => s + (x.total || 0), 0);
  const ready = orders.filter((x: any) => x.status === "Ready").length;
  const pending = orders.filter((x: any) => x.status === "New").length;

  return (
    <div style={{ minHeight: "100vh", background: "#f6f6f6", padding: 20 }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <h1 style={{ fontSize: 28, fontWeight: 800 }}>📊 Dashboard</h1>
        <p style={{ color: "#666" }}>Today Summary - Owner View</p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 16 }}>
          <div style={{ background: "black", color: "white", padding: 20, borderRadius: 16 }}>
            <div>Total Sale</div>
            <div style={{ fontSize: 30, fontWeight: 800 }}>Rs {totalSale}</div>
          </div>
          <div style={{ background: "white", padding: 20, borderRadius: 16 }}>
            <div>Total Orders</div>
            <div style={{ fontSize: 30, fontWeight: 800 }}>{orders.length}</div>
          </div>
          <div style={{ background: "white", padding: 20, borderRadius: 16 }}>
            <div>Pending Orders</div>
            <div style={{ fontSize: 30, fontWeight: 800, color: "#f59e0b" }}>{pending}</div>
          </div>
          <div style={{ background: "white", padding: 20, borderRadius: 16 }}>
            <div>Ready Orders</div>
            <div style={{ fontSize: 30, fontWeight: 800, color: "#16a34a" }}>{ready}</div>
          </div>
          <div style={{ background: "white", padding: 20, borderRadius: 16 }}>
            <div>Menu Items</div>
            <div style={{ fontSize: 30, fontWeight: 800 }}>{menu.length}</div>
          </div>
          <div style={{ background: "white", padding: 20, borderRadius: 16 }}>
            <div>Total Staff</div>
            <div style={{ fontSize: 30, fontWeight: 800 }}>{users.length}</div>
          </div>
        </div>

        <div style={{ background: "white", padding: 20, borderRadius: 16, marginTop: 16 }}>
          <h3>Quick Links</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <a href="/order" style={{ background: "#f6f6f6", padding: "10px 16px", borderRadius: 8, textDecoration: "none", color: "black", fontWeight: 700 }}>New Order →</a>
            <a href="/kitchen" style={{ background: "#f6f6f6", padding: "10px 16px", borderRadius: 8, textDecoration: "none", color: "black", fontWeight: 700 }}>Kitchen →</a>
            <a href="/bill" style={{ background: "#f6f6f6", padding: "10px 16px", borderRadius: 8, textDecoration: "none", color: "black", fontWeight: 700 }}>Bills →</a>
            <a href="/menu" style={{ background: "#f6f6f6", padding: "10px 16px", borderRadius: 8, textDecoration: "none", color: "black", fontWeight: 700 }}>Menu →</a>
            <a href="/admin" style={{ background: "#f6f6f6", padding: "10px 16px", borderRadius: 8, textDecoration: "none", color: "black", fontWeight: 700 }}>Admin →</a>
          </div>
        </div>
      </div>
    </div>
  );
}