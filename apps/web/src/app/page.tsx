"use client";
import { useState } from "react";

export default function QRPage() {
  const [table, setTable] = useState("1");
  const link = `https://smart-restaurant-chi-six.vercel.app/qr/${table}`;
  const qrImg = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${link}`;

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif", textAlign: "center" }}>
      <h1>QR Generate Karo</h1>
      <p>Table Number likho, QR ban jayega!</p>
      <input value={table} onChange={(e) => setTable(e.target.value)} style={{ padding: 14, fontSize: 20, borderRadius: 12, border: "1px solid #ddd", width: 120, textAlign: "center" }} />
      <div style={{ background: "white", padding: 20, borderRadius: 16, marginTop: 20, display: "inline-block" }}>
        <img src={qrImg} alt="QR" style={{ width: 200, height: 200 }} />
        <h2>Table {table}</h2>
        <p style={{ fontSize: 12 }}>{link}</p>
      </div>
      <br />
      <button onClick={() => window.print()} style={{ background: "black", color: "white", border: "none", padding: "14px 30px", borderRadius: 12, fontWeight: 700, marginTop: 20 }}>Print Karo</button>
      <p style={{ marginTop: 10, color: "#666" }}>Is QR ko print karke Table {table} pe chipka do!</p>
    </div>
  );
}