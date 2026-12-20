"use client";
import { useState, useEffect } from "react";
import { supabase } from "../lib/supabaseclient";

export default function Orders() {
  const [restaurant, setRestaurant] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("restaurant");
    if (saved) {
      const r = JSON.parse(saved);
      setRestaurant(r);
      loadOrders(r.id);
    } else {
      window.location.href = "/login";
    }
  }, []);

  const loadOrders = async (restId: string) => {
    const { data } = await supabase.from("orders").select("*").eq("restaurant_id", restId).order("id", { ascending: false });
    if (data) setOrders(data);
  };

  const updateStatus = async (id: number, status: string) => {
    await supabase.from("orders").update({ status: status }).eq("id", id);
    if (restaurant) loadOrders(restaurant.id);
  };

  const markDone = async (id: number) => updateStatus(id, "Done");

  return (
    <div style={{ padding: 15, maxWidth: 800, margin: "auto", fontFamily: "sans-serif" }}>
      <h1>Orders - {restaurant?.name || ""}</h1>
      <button onClick={() => restaurant && loadOrders(restaurant.id)} style={{ padding: "8px 15px", marginBottom: 15 }}>Refresh Orders</button>
      {orders.length === 0 && <p>No orders yet.</p>}
      {orders.map((o: any) => (
        <div key={o.id} style={{ border: "2px solid black", padding: 15, marginBottom: 15 }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <h3 style={{ margin: 0 }}>{o.order_type === "Delivery" ? "🛵 HOME DELIVERY" : "🍽️ TABLE " + (o.table_no || o.table)}</h3>
            <b style={{ background: o.status === "Pending" ? "#facc15" : o.status === "Preparing" ? "#fb923c" : o.status === "Ready" ? "#16a34a" : "#ddd", padding: "4px 10px" }}>{o.status}</b>
          </div>
          <p><b>Customer:</b> {o.customer_name || o.customerName}</p>
          {o.phone && <p><b>Phone:</b> {o.phone} <a href={`tel:${o.phone}`}>📞 Call</a></p>}
          {o.address && <p><b>Address:</b> {o.address}</p>}
          <hr />
          {(o.items || []).map((it: any, i: number) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between" }}><span>{it.name} x1</span><span>Rs {it.price}</span></div>
          ))}
          <h3>Total: Rs {o.total}</h3>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button onClick={() => updateStatus(o.id, "Preparing")} style={{ padding: "8px 12px", background: "#fb923c", color: "white", border: "none" }}>👨‍🍳 Preparing</button>
            <button onClick={() => updateStatus(o.id, "Ready")} style={{ padding: "8px 12px", background: "#16a34a", color: "white", border: "none" }}>✅ Ready</button>
            <button onClick={() => markDone(o.id)} style={{ padding: "8px 12px", background: "black", color: "white", border: "none" }}>Done</button>
          </div>
        </div>
      ))}
    </div>
  );
}