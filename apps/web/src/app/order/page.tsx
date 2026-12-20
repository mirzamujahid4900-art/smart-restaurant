"use client";
import { useState, useEffect } from "react";

const MENU = [
  { name: "Chicken Karahi", price: 1200 },
  { name: "Chicken Biryani", price: 400 },
  { name: "Daal Mash", price: 350 },
  { name: "Roti", price: 20 },
  { name: "Cold Drink", price: 120 },
];

export default function OrderPage() {
  const [table, setTable] = useState("Table 1");
  const [cart, setCart] = useState<any[]>([]);
  const [msg, setMsg] = useState("");

  function addItem(item: any) {
    setCart([...cart, item]);
  }

  function sendOrder() {
    if (cart.length === 0) return alert("Add at least 1 item");
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    const total = cart.reduce((s: number, x: any) => s + x.price, 0);
    orders.push({ id: Date.now(), table, items: cart, total, status: "New", time: new Date().toLocaleTimeString() });
    localStorage.setItem("orders", JSON.stringify(orders));
    setCart([]); setMsg("✅ Order Sent to Kitchen! Total: Rs " + total);
  }

  const total = cart.reduce((s: number, x: any) => s + x.price, 0);

  return (
    <div style={{ minHeight: "100vh", background: "#f6f6f6", padding: 20 }}>
      <div style={{ background: "white", maxWidth: 600, margin: "0 auto", padding: 24, borderRadius: 16 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800 }}>🍽️ New Order</h1>
        <p style={{ color: "#666" }}>Waiter - Select Table & Items</p>

        <label>Select Table</label>
        <select value={table} onChange={(e) => setTable(e.target.value)} style={{ width: "100%", padding: 12, margin: "6px 0", border: "2px solid #ddd", borderRadius: 8 }}>
          <option>Table 1</option><option>Table 2</option><option>Table 3</option><option>Table 4</option><option>Table 5</option><option>Take Away</option>
        </select>

        <h3>Menu</h3>
        {MENU.map((m: any, i: number) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#f9fafb", padding: 12, borderRadius: 8, margin: "6px 0" }}>
            <span><b>{m.name}</b><br />Rs {m.price}</span>
            <button onClick={() => addItem(m)} style={{ padding: "8px 16px", background: "black", color: "white", border: 0, borderRadius: 8, fontWeight: 800 }}>+ ADD</button>
          </div>
        ))}

        <h3>Current Order - {table}</h3>
        {cart.map((c: any, i: number) => <div key={i} style={{ padding: "6px 0", borderBottom: "1px solid #eee" }}>{c.name} - Rs {c.price}</div>)}
        <h2>Total: Rs {total}</h2>

        <button onClick={sendOrder} style={{ width: "100%", padding: 14, background: "#16a34a", color: "white", border: 0, borderRadius: 8, fontWeight: 800, fontSize: 16 }}>SEND TO KITCHEN →</button>
        <p style={{ background: "#f0fdf4", padding: 10, borderRadius: 8 }}>{msg}</p>
      </div>
    </div>
  );
}