"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { supabase } from "../lip/supabaseclient";

function OrderContent() {
  const searchParams = useSearchParams();
  const [menu, setMenu] = useState<any[]>([]);
  const [cart, setCart] = useState<any[]>([]);
  const [table, setTable] = useState("Table 1");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const t = searchParams.get("table");
    if (t) setTable(t);
    const m = JSON.parse(localStorage.getItem("menu") || "[]");
    if (m.length === 0) {
      const d = [
        { id: 1, name: "Chicken Karahi", price: 1200, category: "Main" },
        { id: 2, name: "Chicken Biryani", price: 450, category: "Main" },
        { id: 3, name: "Zinger Burger", price: 550, category: "Fast Food" },
        { id: 4, name: "Cold Drink", price: 150, category: "Drink" },
      ];
      localStorage.setItem("menu", JSON.stringify(d));
      setMenu(d);
    } else setMenu(m);
  }, [searchParams]);

  function add(item: any) {
    const f = cart.find((c: any) => c.id === item.id);
    if (f) setCart(cart.map((c: any) => c.id === item.id ? { ...c, qty: c.qty + 1 } : c));
    else setCart([...cart, { ...item, qty: 1 }]);
  }

  const total = cart.reduce((s: number, x: any) => s + x.price * x.qty, 0);

  async function placeOrder() {
    if (cart.length === 0) { alert("Cart is empty"); return; }
    setSending(true);
    const tableNum = table === "Take Away" ? 0 : parseInt(table.replace("Table ", "")) || 0;
    const { error } = await supabase.from("orders").insert([{
      type: "qr",
      table_number: tableNum,
      items: JSON.stringify(cart),
      total: total,
      status: "Preparing",
      payment_method: "Cash"
    }]);
    setSending(false);
    if (error) { alert("Error: " + error.message); return; }
    setCart([]);
    alert("Order Sent to Kitchen! LIVE");
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f6f6f6", padding: 20 }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <h1 style={{ fontSize: 28, fontWeight: 800 }}>New Order</h1>
        <p style={{ color: "#666" }}>You are ordering for: <b>{table}</b></p>
        <select value={table} onChange={(e) => setTable(e.target.value)} style={{ padding: 10, borderRadius: 8, marginTop: 10 }}>
          <option>Table 1</option><option>Table 2</option><option>Table 3</option><option>Table 4</option><option>Table 5</option><option>Take Away</option>
        </select>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 16 }}>
          {menu.map((m: any) => (
            <div key={m.id} onClick={() => add(m)} style={{ background: "white", padding: 16, borderRadius: 12, cursor: "pointer" }}>
              <div style={{ fontWeight: 800 }}>{m.name}</div>
              <div style={{ color: "#666" }}>Rs {m.price} | {m.category}</div>
              <div style={{ color: "#16a34a", fontWeight: 700, marginTop: 6 }}>+ Add</div>
            </div>
          ))}
        </div>
        <div style={{ background: "white", padding: 20, borderRadius: 16, marginTop: 16 }}>
          <h3>Cart - {table}</h3>
          {cart.length === 0 && <p style={{ color: "#888" }}>No items yet. Tap any item to add.</p>}
          {cart.map((c: any) => (
            <div key={c.id} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #eee" }}>
              <span>{c.name} x {c.qty}</span><span>Rs {c.price * c.qty}</span>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 18, marginTop: 10 }}>
            <span>Total</span><span>Rs {total}</span>
          </div>
          <button onClick={placeOrder} disabled={sending} style={{ width: "100%", background: "black", color: "white", padding: 14, border: "none", borderRadius: 10, fontWeight: 800, marginTop: 12, cursor: "pointer" }}>{sending ? "Sending..." : "Send to Kitchen"}</button>
        </div>
      </div>
    </div>
  );
}

export default function OrderPage() {
  return <Suspense><OrderContent /></Suspense>;
}