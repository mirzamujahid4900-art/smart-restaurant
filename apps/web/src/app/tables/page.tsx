"use client";
import { useState, useEffect } from "react";

export default function TablesPage() {
  const [baseUrl, setBaseUrl] = useState("");

  useEffect(() => {
    setBaseUrl(window.location.origin);
  }, []);

  const tables = ["Table 1", "Table 2", "Table 3", "Table 4", "Table 5", "Take Away"];

  function printQR() {
    window.print();
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f6f6f6", padding: 20 }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <h1 style={{ fontSize: 28, fontWeight: 800 }}>Table QR Codes</h1>
        <p style={{ color: "#666" }}>Print these QR codes and stick them on tables. Customer will scan to order.</p>
        <button onClick={printQR} style={{ background: "black", color: "white", padding: "12px 20px", border: "none", borderRadius: 10, fontWeight: 800, marginTop: 12, cursor: "pointer" }}>Print All QR Codes</button>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 20 }}>
          {tables.map((t) => {
            const link = `${baseUrl}/order?table=${encodeURIComponent(t)}`;
            const qr = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(link)}`;
            return (
              <div key={t} style={{ background: "white", padding: 20, borderRadius: 16, textAlign: "center" }}>
                <h2 style={{ margin: 0 }}>{t}</h2>
                <p style={{ color: "#666", fontSize: 13 }}>Scan to Order</p>
                {baseUrl && <img src={qr} alt={t} style={{ width: 180, height: 180 }} />}
                <div style={{ fontSize: 12, color: "#888", wordBreak: "break-all", marginTop: 8 }}>{link}</div>
                <a href={link} target="_blank" style={{ display: "inline-block", marginTop: 10, background: "#f6f6f6", padding: "8px 16px", borderRadius: 8, textDecoration: "none", color: "black", fontWeight: 700 }}>Open Order Page</a>
              </div>
            );
          })}
        </div>

        <a href="/dashboard" style={{ display: "block", textAlign: "center", marginTop: 20, color: "black", fontWeight: 700 }}>Back to Dashboard</a>
      </div>
    </div>
  );
}