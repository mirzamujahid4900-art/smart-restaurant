"use client";
import { useState, useEffect } from "react";

export default function BillPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [pay, setPay] = useState("Cash");

  useEffect(() => {
    setOrders(JSON.parse(localStorage.getItem("orders") || "[]"));
  }, []);

  function paid(id: number) {
    const left = orders.filter((x: any) => x.id !== id);
    setOrders(left); localStorage.setItem("orders", JSON.stringify(left));
    alert("Payment Done! Bill Closed");
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f6f6f6", padding: 20 }}>
      <div style={{ background: "white", maxWidth: 600, margin: "0 auto", padding: 24, borderRadius: 16 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800 }}>🧾 Cashier - Bills</h1>
        <p style={{ color: "#666" }}>Select Payment Method & Close Bill</p>

        <label>Payment Method</label>
        <select value={pay} onChange={(e) => setPay(e.target.value)} style={{ width: "100%", padding: 12, margin: "6px 0", border: "2px solid #ddd", borderRadius: 8 }}>
          <option>Cash</option><option>JazzCash</option><option>EasyPaisa</option><option>Card</option>
        </select>

        {orders.length === 0 && <p style={{ background: "#f9fafb", padding: 20, borderRadius: 12 }}>No Pending Bills</p>}

        {orders.map((o: any) => (
          <div key={o.id} style={{ background: "#f9fafb", padding: 16, borderRadius: 12, margin: "10px 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <b style={{ fontSize: 18 }}>{o.table}</b>
              <span>{o.time} - {o.status}</span>
            </div>
            {o.items.map((it: any, i: number) => (
              <div key={i} style={{ padding: "4px 0", borderBottom: "1px solid #eee" }}>{it.name} - Rs {it.price}</div>
            ))}
            <h2>Total: Rs {o.total}</h2>
            <p>Pay By: {pay}</p>
            <button onClick={() => paid(o.id)} style={{ width: "100%", padding: 12, background: "#16a34a", color: "white", border: 0, borderRadius: 8, fontWeight: 800 }}>PAYMENT DONE - CLOSE BILL</button>
          </div>
        ))}
      </div>
    </div>
  );
}