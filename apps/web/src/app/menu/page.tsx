"use client";
import { useState, useEffect } from "react";
import { supabase } from "../../lip/supabaseclient";

export default function MenuPage() {
  const [restaurant, setRestaurant] = useState<any>(null);
  const [items, setItems] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Main Course");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("restaurant");
    if (!saved) { window.location.href = "/login"; return; }
    const r = JSON.parse(saved);
    setRestaurant(r);
    load(r.id);
  }, []);

  const load = async (id: string) => {
    const { data } = await supabase.from("menu_items").select("*").eq("restaurant_id", id).order("id", { ascending: false });
    if (data) setItems(data);
    setLoading(false);
  };

  const addItem = async () => {
    if (!name || !price) return alert("Naam aur Price likho!");
    const { error } = await supabase.from("menu_items").insert([{ restaurant_id: restaurant.id, name, price: Number(price), category }]);
    if (error) return alert(error.message);
    setName(""); setPrice("");
    load(restaurant.id);
  };

  const deleteItem = async (id: number) => {
    if (!confirm("Delete kar dun?")) return;
    await supabase.from("menu_items").delete().eq("id", id);
    load(restaurant.id);
  };

  if (loading) return <p style={{ padding: 30 }}>Loading...</p>;

  return (
    <div style={{ background: "#FFF7F0", minHeight: "100vh", fontFamily: "sans-serif", padding: 20 }}>
      <div style={{ maxWidth: 700, margin: "auto" }}>
        <p style={{ color: "#888", margin: 0 }}>👋 Hello,</p>
        <h1 style={{ margin: "2px 0" }}>{restaurant?.name} - Menu</h1>

        <div style={{ background: "#fff", borderRadius: 18, padding: 18, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", marginTop: 15 }}>
          <h3 style={{ marginTop: 0 }}>➕ Nayi Dish Add Karo</h3>
          <input placeholder="Dish ka Naam - jaise Chicken Karahi" value={name} onChange={(e) => setName(e.target.value)} style={{ width: "100%", padding: 13, borderRadius: 12, border: "1px solid #eee", marginBottom: 10, boxSizing: "border-box" }} />
          <input placeholder="Price - jaise 1200" type="number" value={price} onChange={(e) => setPrice(e.target.value)} style={{ width: "100%", padding: 13, borderRadius: 12, border: "1px solid #eee", marginBottom: 10, boxSizing: "border-box" }} />
          <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ width: "100%", padding: 13, borderRadius: 12, border: "1px solid #eee", marginBottom: 12, boxSizing: "border-box" }}>
            <option>Main Course</option><option>BBQ</option><option>Fast Food</option><option>Drinks</option><option>Dessert</option>
          </select>
          <button onClick={addItem} style={{ width: "100%", padding: 14, background: "#FF6B00", color: "#fff", border: "none", borderRadius: 12, fontWeight: "bold", fontSize: 16 }}>Dish Add Karo →</button>
        </div>

        <h3 style={{ marginTop: 20 }}>🍽️ Menu List ({items.length})</h3>
        {items.map((it: any) => (
          <div key={it.id} style={{ background: "#fff", borderRadius: 16, padding: 14, marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 2px 10px rgba(0,0,0,0.05)" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <div style={{ width: 45, height: 45, background: "#FFF0E6", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🍽️</div>
              <div><b>{it.name}</b><p style={{ margin: 0, color: "#888", fontSize: 12 }}>{it.category}</p></div>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <b style={{ color: "#FF6B00" }}>Rs {it.price}</b>
              <button onClick={() => deleteItem(it.id)} style={{ border: "none", background: "#FFE8E8", padding: "7px 10px", borderRadius: 8 }}>🗑️</button>
            </div>
          </div>
        ))}

        <a href="/dashboard" style={{ display: "block", textAlign: "center", marginTop: 20, color: "#FF6B00", fontWeight: "bold", textDecoration: "none" }}>← Dashboard Wapas</a>
      </div>
    </div>
  );
}