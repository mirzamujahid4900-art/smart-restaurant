"use client";
import { useState, useEffect } from "react";

export default function MenuPage() {
  const [menu, setMenu] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [cat, setCat] = useState("Main");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("menu") || "[]");
    if (saved.length > 0) setMenu(saved);
    else {
      const def = [
        { name: "Chicken Karahi", price: 1200, cat: "Main" },
        { name: "Chicken Biryani", price: 400, cat: "Main" },
        { name: "Daal Mash", price: 350, cat: "Main" },
        { name: "Roti", price: 20, cat: "Bread" },
        { name: "Cold Drink", price: 120, cat: "Drink" },
      ];
      setMenu(def); localStorage.setItem("menu", JSON.stringify(def));
    }
  }, []);

  function save(list: any[]) {
    setMenu(list); localStorage.setItem("menu", JSON.stringify(list));
  }

  function addItem() {
    if (!name || !price) return alert("Enter Name + Price");
    save([...menu, { name, price: Number(price), cat }]);
    setName(""); setPrice("");
  }

  function delItem(i: number) {
    if (!confirm("Delete this item?")) return;
    save(menu.filter((_: any, idx: number) => idx !== i));
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f6f6f6", padding: 20 }}>
      <div style={{ background: "white", maxWidth: 600, margin: "0 auto", padding: 24, borderRadius: 16 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800 }}>📋 Menu Manager</h1>
        <p style={{ color: "#666" }}>Add / Delete Menu Items - Owner Only</p>

        <h3>Add New Item</h3>
        <input placeholder="Item Name - Chicken Tikka" value={name} onChange={(e) => setName(e.target.value)} style={{ width: "100%", padding: 12, margin: "6px 0", border: "2px solid #ddd", borderRadius: 8, boxSizing: "border-box" }} />
        <input type="number" placeholder="Price - 500" value={price} onChange={(e) => setPrice(e.target.value)} style={{ width: "100%", padding: 12, margin: "6px 0", border: "2px solid #ddd", borderRadius: 8, boxSizing: "border-box" }} />
        <select value={cat} onChange={(e) => setCat(e.target.value)} style={{ width: "100%", padding: 12, margin: "6px 0", border: "2px solid #ddd", borderRadius: 8 }}>
          <option>Main</option><option>Bread</option><option>Drink</option><option>Starter</option><option>Dessert</option>
        </select>
        <button onClick={addItem} style={{ width: "100%", padding: 12, background: "black", color: "white", border: 0, borderRadius: 8, fontWeight: 800 }}>+ ADD ITEM</button>

        <h3 style={{ marginTop: 20 }}>Current Menu - {menu.length} Items</h3>
        {menu.map((m: any, i: number) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#f9fafb", padding: 12, borderRadius: 8, margin: "6px 0" }}>
            <span><b>{m.name}</b><br />Rs {m.price} - {m.cat}</span>
            <button onClick={() => delItem(i)} style={{ padding: "8px 14px", background: "#dc2626", color: "white", border: 0, borderRadius: 8, fontWeight: 800 }}>DELETE</button>
          </div>
        ))}
      </div>
    </div>
  );
}