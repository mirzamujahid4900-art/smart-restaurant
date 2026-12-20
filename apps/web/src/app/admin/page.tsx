"use client";
import { useState, useEffect } from "react";

export default function AdminPage() {
  const [hName, setHName] = useState("");
  const [hCity, setHCity] = useState("");
  const [uName, setUName] = useState("");
  const [uID, setUID] = useState("");
  const [uPass, setUPass] = useState("");
  const [uRole, setURole] = useState("Waiter");
  const [hSelect, setHSelect] = useState("");
  const [hotels, setHotels] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    setHotels(JSON.parse(localStorage.getItem("hotels") || "[]"));
    setUsers(JSON.parse(localStorage.getItem("users") || "[]"));
  }, []);

  function addHotel() {
    if (!hName) return alert("Hotel ka naam likho");
    const h = [...hotels, { name: hName, city: hCity }];
    setHotels(h); localStorage.setItem("hotels", JSON.stringify(h));
    setHSelect(hName); setHName(""); setHCity("");
    alert("Hotel ban gaya!");
  }

  function addUser() {
    if (!uID || !uPass) return alert("ID + Password likho");
    if (users.find((x: any) => x.id === uID)) return alert("Ye ID pehle se hai!");
    const u = [...users, { hotel: hSelect, name: uName, id: uID, pass: uPass, role: uRole }];
    setUsers(u); localStorage.setItem("users", JSON.stringify(u));
    setMsg("✅ ID Ban Gayi! ID: " + uID + " | Password: " + uPass + " | Hotel: " + hSelect);
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f6f6f6", padding: 20 }}>
      <div style={{ background: "white", maxWidth: 600, margin: "0 auto", padding: 24, borderRadius: 16 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800 }}>👑 Super Admin</h1>
        <p style={{ color: "#666" }}>Sirf Maalik ke liye</p>

        <h2 style={{ marginTop: 20 }}>1. Add Hotel</h2>
        <input placeholder="Hotel Ka Naam" value={hName} onChange={(e) => setHName(e.target.value)} style={{ width: "100%", padding: 12, margin: "6px 0", border: "2px solid #ddd", borderRadius: 8, boxSizing: "border-box" }} />
        <input placeholder="Shehar - Lala Musa" value={hCity} onChange={(e) => setHCity(e.target.value)} style={{ width: "100%", padding: 12, margin: "6px 0", border: "2px solid #ddd", borderRadius: 8, boxSizing: "border-box" }} />
        <button onClick={addHotel} style={{ width: "100%", padding: 12, background: "black", color: "white", border: 0, borderRadius: 8, fontWeight: 800 }}>+ HOTEL SAVE KARO</button>

        <h2 style={{ marginTop: 25 }}>2. Add User - ID Banao</h2>
        <select value={hSelect} onChange={(e) => setHSelect(e.target.value)} style={{ width: "100%", padding: 12, margin: "6px 0", border: "2px solid #ddd", borderRadius: 8 }}>
          <option value="">Hotel Chuno</option>
          {hotels.map((h: any, i: number) => <option key={i} value={h.name}>{h.name}</option>)}
        </select>
        <input placeholder="Naam - Ahmed Waiter" value={uName} onChange={(e) => setUName(e.target.value)} style={{ width: "100%", padding: 12, margin: "6px 0", border: "2px solid #ddd", borderRadius: 8, boxSizing: "border-box" }} />
        <input placeholder="Login ID - mirza-waiter1" value={uID} onChange={(e) => setUID(e.target.value)} style={{ width: "100%", padding: 12, margin: "6px 0", border: "2px solid #ddd", borderRadius: 8, boxSizing: "border-box" }} />
        <input placeholder="Password - 1234" value={uPass} onChange={(e) => setUPass(e.target.value)} style={{ width: "100%", padding: 12, margin: "6px 0", border: "2px solid #ddd", borderRadius: 8, boxSizing: "border-box" }} />
        <select value={uRole} onChange={(e) => setURole(e.target.value)} style={{ width: "100%", padding: 12, margin: "6px 0", border: "2px solid #ddd", borderRadius: 8 }}>
          <option>Waiter</option><option>Cashier</option><option>Kitchen</option><option>Manager</option>
        </select>
        <button onClick={addUser} style={{ width: "100%", padding: 12, background: "black", color: "white", border: 0, borderRadius: 8, fontWeight: 800 }}>+ ID BANAO</button>
        <p style={{ background: "#f0fdf4", padding: 10, borderRadius: 8 }}>{msg}</p>

        <h3>Bani Hui IDs</h3>
        {users.map((x: any, i: number) => (
          <div key={i} style={{ background: "#f9fafb", padding: 10, borderRadius: 8, margin: "6px 0" }}>
            <b>{x.name}</b> - {x.hotel}<br />ID: {x.id} - Pass: {x.pass} - Role: {x.role}
          </div>
        ))}
      </div>
    </div>
  );
}