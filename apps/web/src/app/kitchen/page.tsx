"use client";
import { useState, useEffect } from "react";

export default function KitchenPage() {
  const [orders, setOrders] = useState<any[]>([]);

  function load() {
    setOrders(JSON.parse(localStorage.getItem("orders") || "[]"));
  }

  useEffect(() => {
    load();
    const t = setInterval(load, 3000);
    return () => clearInterval(t);
  }, []);

  function markReady(id: number) {
    const o = orders.map((x: any) => x.id === id ? { ...x, status: "Ready" } : x);
    setOrders(o); localStorage.setItem("orders", JSON.stringify(o));
  }

  function markDone(id: number) {
    const o = orders.filter((x: any) => x.id !== id);
    setOrders(o); localStorage.setItem("orders", JSON.stringify(o));
  }

  return (
    <div style={{ minHeight: "100vh", background: "#111", padding: 20 }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <h1 style={{ color: "white", fontSize: 28, fontWeight: 800 }}>👨‍🍳 Kitchen Orders</h1>
        <p style={{ color: "#aaa" }}>New orders will appear here automatically</p>

        {orders.length === 0 && <p style={{ color: "white", background: "#222", padding: 20, borderRadius: 12 }}>No Orders Yet - Waiting...</p>}

        {orders.map((o: any) => (
          <div key={o.id} style={{ background: "white", padding: 20, borderRadius: 16, margin: "12px 0", borderLeft: o.status === "Ready" ? "8px solid green" : "8px solid orange" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <b style={{ fontSize: 20 }}>{o.table}</b>
              <span>{o.time} - {o.status}</span>
            </div>
            {o.items.map((it: any, i: number) => (
              <div key={i} style={{ padding: "8px 0", borderBottom: "1px solid #eee", fontSize: 17 }}>{it.name} - Rs {it.price}</div>
            ))}
            <h3>Total: Rs {o.total}</h3>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => markReady(o.id)} style={{ flex: 1, padding: 12, background: "#f59e0b", color: "white", border: 0, borderRadius: 8, fontWeight: 800 }}>MARK READY</button>
              <button onClick={() => markDone(o.id)} style={{ flex: 1, padding: 12, background: "#16a34a", color: "white", border: 0, borderRadius: 8, fontWeight: 800 }}>DONE / SERVED</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}