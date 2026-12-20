"use client";
import { useState } from "react";

const items = [
  { name: "Chicken Biryani", price: 350 },
  { name: "Chicken Karahi", price: 1450 },
  { name: "Chai", price: 150 },
  { name: "Zinger Burger", price: 550 },
];

export default function DeliveryPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [cart, setCart] = useState<string[]>([]);
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div style={{ padding: 20, textAlign: "center", fontFamily: "sans-serif" }}>
        <h1>✅ Delivery Order Ho Gaya!</h1>
        <p>{name} - Tumhara khana {address} pe aa raha hai!</p>
        <p>Rider thori dair me call karega - {phone}</p>
      </div>
    );
  }

  return (
    <div style={{ background: "#f6f6f6", minHeight: "100vh", padding: 20, fontFamily: "sans-serif" }}>
      <h1>🏠 Home Delivery - Mirza Hotel</h1>
      <p>Ghar bethe order karo, Map pe location pin karo!</p>

      <input placeholder="Tumhara Naam" value={name} onChange={(e) => setName(e.target.value)} style={{ width: "100%", padding: 14, borderRadius: 12, border: "1px solid #ddd", marginTop: 15, boxSizing: "border-box" }} />
      <input placeholder="Mobile Number - 0300-1234567" value={phone} onChange={(e) => setPhone(e.target.value)} style={{ width: "100%", padding: 14, borderRadius: 12, border: "1px solid #ddd", marginTop: 10, boxSizing: "border-box" }} />
      <input placeholder="Ghar ka Address" value={address} onChange={(e) => setAddress(e.target.value)} style={{ width: "100%", padding: 14, borderRadius: 12, border: "1px solid #ddd", marginTop: 10, boxSizing: "border-box" }} />

      <h3 style={{ marginTop: 20 }}>📍 Tumhari Location - Map</h3>
      <iframe
        title="map"
        src="https://www.google.com/maps?q=Lala+Musa,Punjab&output=embed"
        style={{ width: "100%", height: 250, border: "none", borderRadius: 12 }}
      />
      <p style={{ fontSize: 12, color: "#666" }}>Map me apna ilaqa dekh ke address likho, rider isi pe aayega!</p>

      <h3>Menu</h3>
      {items.map((item) => (
        <div key={item.name} style={{ background: "white", padding: 15, borderRadius: 12, marginTop: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div><b>{item.name}</b><br />Rs. {item.price}</div>
          <button onClick={() => setCart([...cart, item.name])} style={{ background: "#16a34a", color: "white", border: "none", padding: "10px 18px", borderRadius: 10, fontWeight: 700 }}>Add +</button>
        </div>
      ))}

      <p style={{ marginTop: 15 }}>Cart: {cart.length} - {cart.join(", ")}</p>
      <button onClick={() => setDone(true)} style={{ width: "100%", background: "black", color: "white", border: "none", padding: 15, borderRadius: 12, fontSize: 18, fontWeight: 700 }}>Delivery Order Karo</button>
    </div>
  );
}