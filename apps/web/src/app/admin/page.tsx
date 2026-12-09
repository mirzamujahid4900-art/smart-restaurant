"use client";
import { useState } from "react";

export default function AdminPage() {
  const [restaurants, setRestaurants] = useState([
    { name: "Al-Rehman Biryani", code: "REST-101", city: "Rawalpindi", plan: "Premium", fee: 10000, expiry: "2027-01-07", mode: "Auto", manualActive: true },
    { name: "Pizza Point", code: "REST-202", city: "Islamabad", plan: "Basic", fee: 5000, expiry: "2026-12-10", mode: "Manual", manualActive: true },
  ]);

  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [plan, setPlan] = useState("Basic");
  const [fee, setFee] = useState("");
  const [expiry, setExpiry] = useState("");
  const [mode, setMode] = useState("Auto");

  const totalEarning = restaurants.reduce((total, r) => total + Number(r.fee || 0), 0);
  const today = new Date().toISOString().split("T")[0];

  const addRestaurant = () => {
    if (!name || !city) return alert("Naam aur City likho!");
    const code = "REST-" + Math.floor(100 + Math.random() * 900);
    setRestaurants([{ name, code, city, plan, fee: Number(fee || 0), expiry, mode, manualActive: true }, ...restaurants]);
    setName(""); setCity(""); setFee(""); setExpiry("");
    alert(`Restaurant ban gaya! Code: ${code} | Mode: ${mode}`);
  };

  const toggleManual = (index: number) => {
    const copy = [...restaurants];
    copy[index].manualActive = !copy[index].manualActive;
    setRestaurants(copy);
  };

  const toggleMode = (index: number) => {
    const copy = [...restaurants];
    copy[index].mode = copy[index].mode === "Auto" ? "Manual" : "Auto";
    setRestaurants(copy);
  };

  const inputStyle: any = { padding: 10, border: "1px solid #ddd", borderRadius: 8, width: "100%", marginBottom: 10 };

  return (
    <div style={{ padding: 20, maxWidth: 1000, margin: "0 auto" }}>
      <h1>Super Admin 👑</h1>
      <p>Auto ya Manual - Aapki Marzi</p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 20 }}>
        <div style={{ border: "1px solid #ddd", padding: 16, borderRadius: 12, textAlign: "center" }}><h2>{restaurants.length}</h2><p>Total Restaurants</p></div>
        <div style={{ border: "1px solid #ddd", padding: 16, borderRadius: 12, textAlign: "center" }}><h2>{restaurants.length * 5}</h2><p>Total Tables</p></div>
        <div style={{ border: "1px solid #ddd", padding: 16, borderRadius: 12, textAlign: "center", background: "#e8f5e9" }}><h2>Rs. {totalEarning.toLocaleString()}</h2><p>Is Mahine ki Earning</p></div>
      </div>

      <div style={{ padding: 20, border: "1px solid #ddd", borderRadius: 12, background: "#f9f9f9" }}>
        <h3>➕ Naya Restaurant Add Karo</h3>
        <input style={inputStyle} placeholder="Restaurant ka naam" value={name} onChange={(e) => setName(e.target.value)} />
        <input style={inputStyle} placeholder="City - Rawalpindi" value={city} onChange={(e) => setCity(e.target.value)} />
        <select style={inputStyle} value={plan} onChange={(e) => setPlan(e.target.value)}><option>Basic</option><option>Premium</option></select>
        <input style={inputStyle} type="number" placeholder="Mahine ki Fee - 10000" value={fee} onChange={(e) => setFee(e.target.value)} />
        <label style={{ fontSize: 13, color: "#666" }}>Control Mode</label>
        <select style={inputStyle} value={mode} onChange={(e) => setMode(e.target.value)}><option>Auto</option><option>Manual</option></select>
        <label style={{ fontSize: 13, color: "#666" }}>Expiry Date (Sirf Auto ke liye)</label>
        <input style={inputStyle} type="date" value={expiry} onChange={(e) => setExpiry(e.target.value)} />
        <button onClick={addRestaurant} style={{ padding: "10px 20px", background: "black", color: "white", border: "none", borderRadius: 8, cursor: "pointer" }}>Create Restaurant</button>
      </div>

      <div style={{ display: "grid", gap: 12, marginTop: 20 }}>
        {restaurants.map((r, i) => {
          const isExpired = r.mode === "Auto" && r.expiry && r.expiry < today;
          const isActive = r.mode === "Auto" ? !isExpired : r.manualActive;
          return (
            <div key={i} style={{ border: isActive ? "1px solid #ddd" : "1px solid red", borderRadius: 12, padding: 16, background: isActive ? "white" : "#fff5f5" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div><b>{r.name}</b><p style={{ margin: "4px 0", color: "#666" }}>{r.city} | {r.plan} | Fee: Rs. {Number(r.fee).toLocaleString()} | Expiry: {r.expiry || "Koi nahi"}</p><span style={{ background: "#eee", padding: "4px 10px", borderRadius: 20, fontSize: 13 }}>Code: {r.code}</span></div>
                <span style={{ background: isActive ? "green" : "red", color: "white", padding: "5px 12px", borderRadius: 20, fontSize: 13 }}>{isActive ? "ACTIVE" : "BAND HAI"}</span>
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                <button onClick={() => toggleMode(i)} style={{ padding: "6px 14px", borderRadius: 20, border: "1px solid #ddd", cursor: "pointer", background: r.mode === "Auto" ? "black" : "white", color: r.mode === "Auto" ? "white" : "black" }}>Mode: {r.mode}</button>
                {r.mode === "Manual" && (
                  <button onClick={() => toggleManual(i)} style={{ padding: "6px 14px", borderRadius: 20, border: "none", cursor: "pointer", background: r.manualActive ? "red" : "green", color: "white" }}>{r.manualActive ? "Band Karo 🔴" : "Chalu Karo 🟢"}</button>
                )}
                {r.mode === "Auto" && <span style={{ fontSize: 13, color: "#666", alignSelf: "center" }}>Auto me date se khud band hoga</span>}
              </div>
            </div>
          );
        })}
      </div>
      <a href="/" style={{ display: "inline-block", marginTop: 24 }}>← Back to Home</a>
    </div>
  );
}