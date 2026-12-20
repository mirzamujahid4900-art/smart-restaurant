"use client";
import { useState } from "react";

const initialTables = [
  { id: 1, status: "FREE", order: "-", bill: 0 },
  { id: 2, status: "OCCUPIED", order: "Biryani x 2", bill: 700 },
  { id: 3, status: "BILL PENDING", order: "Karahi x 1, Chai x 4", bill: 2050 },
  { id: 4, status: "FREE", order: "-", bill: 0 },
  { id: 5, status: "OCCUPIED", order: "Zinger x 2", bill: 1100 },
  { id: 6, status: "FREE", order: "-", bill: 0 },
];

export default function OrdersPage() {
  const [tables, setTables] = useState(initialTables);

  const getColor = (s: string) => {
    if (s === "FREE") return "#16a34a";
    if (s === "OCCUPIED") return "#dc2626";
    return "#f59e0b";
  };

  return (
    <div style={{ background: "#f6f6f6", minHeight: "100vh", padding: 20, fontFamily: "sans-serif" }}>
      <h1 style={{ fontSize: 28, fontWeight: 800 }}>Orders + Tables</h1>
      <p style={{ color: "#666" }}>Sabz = FREE | Laal = OCCUPIED | Peela = BILL PENDING</p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 15, marginTop: 20 }}>
        {tables.map((t) => (
          <div key={t.id} style={{ background: "white", padding: 15, borderRadius: 12, borderTop: `6px solid ${getColor(t.status)}` }}>
            <h2>Table {t.id}</h2>
            <p style={{ background: getColor(t.status), color: "white", display: "inline-block", padding: "4px 10px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>{t.status}</p>
            <p style={{ marginTop: 10 }}>Order: {t.order}</p>
            <p style={{ fontWeight: 700 }}>Total Bill: Rs. {t.bill}</p>
            <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
              <button style={{ flex: 1, background: "black", color: "white", border: "none", padding: 10, borderRadius: 8, fontWeight: 700 }}>Start Order</button>
              <button style={{ flex: 1, background: "#16a34a", color: "white", border: "none", padding: 10, borderRadius: 8, fontWeight: 700 }}>Bill Print</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}