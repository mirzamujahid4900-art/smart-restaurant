"use client";
import { useState, useEffect } from "react";
import { supabase } from "../lip/supabaseclient";

export default function KitchenPage() {
  const [orders, setOrders] = useState<any[]>([]);

  async function load() {
    const { data } = await supabase.from("orders").select("*").order("created_at", { ascending: false });
    if (data) setOrders(data);
  }

  useEffect(() => {
    load();
    const t = setInterval(load, 3000);
    return () => clearInterval(t);
  }, []);

  async function markReady(id: number) {
    await supabase.from("orders").update({ status: "Ready" }).eq("id", id);
    load();
  }

  async function markDone(id: number) {
    await supabase.from("orders").delete().eq("id", id);
    load();
  }

  function parseItems(items: any) {
    try {
      if (typeof items === "string") return JSON.parse(items);
      return items || [];
    } catch { return []; }
  }

  return (
    <div style={{ minHeight: "100vh", background: "#111", padding: 20 }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <h1 style={{ color: "white", fontSize: 28, fontWeight: 800 }}>👨‍🍳 Kitchen Orders - LIVE</h1>
        <p style={{ color: "#aaa" }}>New orders will appear here automatically</p>
        {orders.length === 0 && <p style={{ color: "white", background: "#222", padding: 20, borderRadius: 12 }}>No Orders Yet - Waiting...</p>}
        {orders.map((o: any) => {
          const items = parseItems(o.items);
          const tableName = o.table_number === 0 ? "Take Away" : "Table " + o.table_number;
          return (
            <div key={o.id} style={{ background: "white", padding: 20, borderRadius: 16, margin: "12px 0", borderLeft: o.status === "Ready" ? "8px solid green" : "8px solid orange" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <b style={{ fontSize: 20 }}>{tableName}</b>
                <span>{o.status} - #{o.id}</span>
              </div>
              {items.map((it: any, i: number) => (
                <div key={i} style={{ padding: "8px 0", borderBottom: "1px solid #eee", fontSize: 17 }}>{it.name} x {it.qty} - Rs {it.price * (it.qty || 1)}</div>
              ))}
              <h3>Total: Rs {o.total}</h3>
              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={() => markReady(o.id)} style={{ flex: 1, padding: 12, background: "#f59e0b", color: "white", border: 0, borderRadius: 8, fontWeight: 800 }}>MARK READY</button>
                <button onClick={() => markDone(o.id)} style={{ flex: 1, padding: 12, background: "#16a34a", color: "white", border: 0, borderRadius: 8, fontWeight: 800 }}>DONE / SERVED</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}