"use client";
import { useState } from "react";
import { useParams } from "next/navigation";

const items = [
  { name: "Chicken Biryani", price: 350 },
  { name: "Chicken Karahi", price: 1450 },
  { name: "Chai", price: 150 },
  { name: "Zinger Burger", price: 550 },
];

export default function QRPage() {
  const params = useParams();
  const table = params.table;
  const [cart, setCart] = useState<string[]>([]);
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div style={{ padding: 20, textAlign: "center", fontFamily: "sans-serif" }}>
        <h1>✅ Order Ho Gaya!</h1>
        <p>Table {table} - Tumhara order kitchen ko chala gaya!</p>
      </div>
    );
  }

  return (
    <div style={{ background: "#f6f6f6", minHeight: "100vh", padding: 20, fontFamily: "sans-serif" }}>
      <h1>Mirza Hotel</h1>
      <h2 style={{ background: "black", color: "white", display: "inline-block", padding: "6px 14px", borderRadius: 20 }}>Table {table}</h2>
      <p>Menu se select karo!</p>
      {items.map((item) => (
        <div key={item.name} style={{ background: "white", padding: 15, borderRadius: 12, marginTop: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div><b>{item.name}</b><br />Rs. {item.price}</div>
          <button onClick={() => setCart([...cart, item.name])} style={{ background: "#16a34a", color: "white", border: "none", padding: "10px 18px", borderRadius: 10, fontWeight: 700 }}>Add +</button>
        </div>
      ))}
      <p style={{ marginTop: 20 }}>Cart: {cart.length} - {cart.join(", ")}</p>
      <button onClick={() => setDone(true)} style={{ width: "100%", background: "black", color: "white", border: "none", padding: 15, borderRadius: 12, fontSize: 18, fontWeight: 700 }}>Order Karo</button>
    </div>
  );
}