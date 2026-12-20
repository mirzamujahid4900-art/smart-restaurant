"use client";
import { useState } from "react";

const items = [
  { name: "Chicken Biryani", price: 350, img: "🍛" },
  { name: "Chicken Karahi", price: 1450, img: "🍲" },
  { name: "Chai", price: 150, img: "🍵" },
  { name: "Zinger Burger", price: 550, img: "🍔" },
  { name: "Malai Boti", price: 800, img: "🍢" },
  { name: "Fries", price: 300, img: "🍟" },
];

export default function MenuPage() {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState(0);

  const filtered = items.filter((i) => i.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ background: "#f6f6f6", minHeight: "100vh", padding: 20, fontFamily: "sans-serif" }}>
      <h1 style={{ fontSize: 28, fontWeight: 800 }}>Our Menu</h1>
      <p>Cart me: {cart} cheezain</p>

      <input
        placeholder="Biryani, Karahi, Chai dhoondo..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: "100%", padding: 14, borderRadius: 12, border: "1px solid #ddd", marginTop: 15, fontSize: 16 }}
      />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 15, marginTop: 20 }}>
        {filtered.map((item) => (
          <div key={item.name} style={{ background: "white", padding: 15, borderRadius: 12, textAlign: "center" }}>
            <div style={{ fontSize: 45 }}>{item.img}</div>
            <h3 style={{ margin: "10px 0 5px" }}>{item.name}</h3>
            <p style={{ fontWeight: 700 }}>Rs. {item.price}</p>
            <button
              onClick={() => setCart(cart + 1)}
              style={{ background: "#16a34a", color: "white", border: "none", padding: "10px 20px", borderRadius: 10, fontSize: 16, fontWeight: 700, width: "100%", cursor: "pointer" }}
            >
              Add +
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}