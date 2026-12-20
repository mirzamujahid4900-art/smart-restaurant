"use client";
import { useState, useEffect } from "react";
import { supabase } from "../lib/supabaseclient";

export default function Dashboard() {
  const [restaurant, setRestaurant] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [menuItems, setMenuItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("restaurant");
    if (!saved) { window.location.href = "/login"; return; }
    const r = JSON.parse(saved);
    setRestaurant(r);
    loadData(r.id);
  }, []);

  const loadData = async (restId: string) => {
    const { data: ord } = await supabase.from("orders").select("*").eq("restaurant_id", restId).order("id", { ascending: false });
    if (ord) setOrders(ord);
    const { data: items } = await supabase.from("menu_items").select("*").eq("restaurant_id", restId);
    if (items) setMenuItems(items);
    setLoading(false);
  };

  const todayOrders = orders.filter((o: any) => {
    const d = new Date(o.created_at || Date.now());
    const now = new Date();
    return d.getDate() === now.getDate() && d.getMonth() === now.getMonth();
  });
  const revenue = orders.reduce((s, o: any) => s + Number(o.total || 0), 0);
  const pending = orders.filter((o: any) => o.status === "Pending" || o.status === "Preparing").length;
  const done = orders.filter((o: any) => o.status === "Done").length;

  if (loading) return <p style={{ padding: 30, fontSize: 20 }}>Loading Dashboard...</p>;

  const card = { background: "#fff", borderRadius: 18, padding: 18, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" };

  return (
    <div style={{ background: "#FFF7F0", minHeight: "100vh", fontFamily: "sans-serif", display: "flex" }}>
      {/* LEFT SIDEBAR - Reztro Style */}
      <div style={{ width: 230, background: "#fff", padding: 20, display: "none" }} id="sidebar"></div>
      <div style={{ flex: 1, padding: 20, maxWidth: 1100, margin: "auto", width: "100%" }}>
        {/* TOP HEADER */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <div>
            <p style={{ margin: 0, color: "#888" }}>👋 Hello,</p>
            <h1 style={{ margin: "2px 0", fontSize: 28 }}>{restaurant?.name || "My Restaurant"}</h1>
            <p style={{ margin: 0, color: "#888", fontSize: 13 }}>Welcome back! Here is your business today.</p>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <a href="/menu" style={{ background: "#111", color: "#fff", padding: "10px 16px", borderRadius: 12, textDecoration: "none", fontWeight: "bold" }}>+ Add Menu</a>
            <a href="/qr" style={{ background: "#FF6B00", color: "#fff", padding: "10px 16px", borderRadius: 12, textDecoration: "none", fontWeight: "bold" }}>📷 QR Code</a>
          </div>
        </div>

        {/* TOP MENU BUTTONS - Mobile ke liye */}
        <div style={{ display: "flex", gap: 8, marginTop: 18, flexWrap: "wrap" }}>
          <a href="/dashboard" style={{ background: "#FF6B00", color: "#fff", padding: "8px 16px", borderRadius: 20, textDecoration: "none", fontWeight: "bold", fontSize: 14 }}>🏠 Dashboard</a>
          <a href="/orders" style={{ background: "#fff", color: "#333", padding: "8px 16px", borderRadius: 20, textDecoration: "none", fontWeight: "bold", fontSize: 14, border: "1px solid #eee" }}>📦 Orders ({pending})</a>
          <a href="/menu" style={{ background: "#fff", color: "#333", padding: "8px 16px", borderRadius: 20, textDecoration: "none", fontWeight: "bold", fontSize: 14, border: "1px solid #eee" }}>🍽️ Menu ({menuItems.length})</a>
          <a href="/qr" style={{ background: "#fff", color: "#333", padding: "8px 16px", borderRadius: 20, textDecoration: "none", fontWeight: "bold", fontSize: 14, border: "1px solid #eee" }}>📷 QR Code</a>
        </div>

        {/* 4 STATS CARDS - Reztro jaisa */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 12, marginTop: 20 }}>
          <div style={{ ...card, background: "#FF6B00", color: "#fff" }}>
            <p style={{ margin: 0, opacity: 0.9, fontSize: 13 }}>Total Revenue</p>
            <h2 style={{ margin: "6px 0" }}>Rs {revenue}</h2>
            <p style={{ margin: 0, fontSize: 12 }}>📈 All time sales</p>
          </div>
          <div style={card}>
            <p style={{ margin: 0, color: "#888", fontSize: 13 }}>Total Orders</p>
            <h2 style={{ margin: "6px 0" }}>{orders.length}</h2>
            <p style={{ margin: 0, fontSize: 12, color: "#16a34a" }}>● {todayOrders.length} today</p>
          </div>
          <div style={card}>
            <p style={{ margin: 0, color: "#888", fontSize: 13 }}>Pending Orders</p>
            <h2 style={{ margin: "6px 0", color: "#FF6B00" }}>{pending}</h2>
            <p style={{ margin: 0, fontSize: 12 }}>⏳ Need attention</p>
          </div>
          <div style={card}>
            <p style={{ margin: 0, color: "#888", fontSize: 13 }}>Completed</p>
            <h2 style={{ margin: "6px 0", color: "#16a34a" }}>{done}</h2>
            <p style={{ margin: 0, fontSize: 12 }}>✅ Done orders</p>
          </div>
        </div>

        {/* TRENDING MENU + RECENT ORDERS */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 14, marginTop: 16 }}>
          <div style={card}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <h3 style={{ margin: 0 }}>🔥 Trending Menu</h3>
              <a href="/menu" style={{ color: "#FF6B00", textDecoration: "none", fontWeight: "bold", fontSize: 13 }}>See All →</a>
            </div>
            {menuItems.length === 0 && <p style={{ color: "#888" }}>No menu items yet. Add your first item!</p>}
            {menuItems.slice(0, 4).map((it: any, i: number) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #f5f5f5" }}>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <div style={{ width: 42, height: 42, background: "#FFF0E6", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🍽️</div>
                  <div><b>{it.name}</b><p style={{ margin: 0, color: "#888", fontSize: 12 }}>{it.category || "Main Course"}</p></div>
                </div>
                <b style={{ color: "#FF6B00" }}>Rs {it.price}</b>
              </div>
            ))}
          </div>

          <div style={card}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <h3 style={{ margin: 0 }}>📦 Recent Orders</h3>
              <a href="/orders" style={{ color: "#FF6B00", textDecoration: "none", fontWeight: "bold", fontSize: 13 }}>See All →</a>
            </div>
            {orders.length === 0 && <p style={{ color: "#888" }}>No orders yet. Share your QR!</p>}
            {orders.slice(0, 4).map((o: any, i: number) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #f5f5f5" }}>
                <div><b>{o.order_type === "Delivery" ? "🛵 Delivery" : "🍽️ " + (o.table_no || "")}</b><p style={{ margin: 0, color: "#888", fontSize: 12 }}>{o.customer_name} - {(o.items || []).length} items</p></div>
                <div style={{ textAlign: "right" }}><b>Rs {o.total}</b><p style={{ margin: 0, fontSize: 12, color: o.status === "Pending" ? "#FF6B00" : "#16a34a" }}>{o.status}</p></div>
              </div>
            ))}
          </div>
        </div>

        <p style={{ textAlign: "center", color: "#aaa", fontSize: 12, marginTop: 25 }}>Reztro Style Dashboard • Made for {restaurant?.name}</p>
      </div>
    </div>
  );
}