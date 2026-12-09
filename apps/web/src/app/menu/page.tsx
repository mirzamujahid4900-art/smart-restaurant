"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";

const MENU = [
  { id: 1, name: "Chicken Biryani", price: 350, cat: "Biryani" },
  { id: 2, name: "Beef Biryani", price: 420, cat: "Biryani" },
  { id: 3, name: "Chicken Karahi", price: 1200, cat: "Karahi" },
  { id: 4, name: "Malai Boti", price: 850, cat: "BBQ" },
  { id: 5, name: "Zinger Burger", price: 550, cat: "Fast Food" },
  { id: 6, name: "Cold Drink", price: 120, cat: "Drinks" },
  { id: 7, name: "Mint Margarita", price: 300, cat: "Drinks" },
  { id: 8, name: "Kheer", price: 250, cat: "Meetha" },
];

function MenuPage() {
  const searchParams = useSearchParams();
  const tableFromQR = searchParams.get("table") || "1";
  const [table, setTable] = useState(tableFromQR);
  const [cart, setCart] = useState<any>({});
  const [name, setName] = useState("");
  const [done, setDone] = useState(false);
  const [orderNo, setOrderNo] = useState(0);

  useEffect(() => { setTable(tableFromQR); }, [tableFromQR]);

  const add = (id: number) => setCart((c: any) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const remove = (id: number) => setCart((c: any) => {
    const n = { ...c }; if (n[id] > 1) n[id]--; else delete n[id]; return n;
  });

  const total = Object.entries(cart).reduce((s: number, [id, qty]: any) => {
    const item = MENU.find(m => m.id == id); return s + (item ? item.price * qty : 0);
  }, 0);
  const count = Object.values(cart).reduce((s: number, q: any) => s + q, 0);

  const placeOrder = () => {
    if (count === 0) return alert("Pehle kuch select karein!");
    const items = Object.entries(cart).map(([id, qty]: any) => {
      const m = MENU.find(x => x.id == id)!;
      return { name: m.name, price: m.price, qty };
    });
    const order = {
      id: Date.now(),
      table: Number(table),
      customer: name || "QR Customer",
      items,
      total,
      status: "New",
      time: new Date().toLocaleTimeString("en-PK", { hour: '2-digit', minute: '2-digit' }),
    };
    const old = JSON.parse(localStorage.getItem("qr_orders") || "[]");
    localStorage.setItem("qr_orders", JSON.stringify([...old, order]));
    setOrderNo(old.length + 1);
    setDone(true);
  };

  if (done) return (
    <div style={{ maxWidth: 420, margin: "40px auto", padding: 20, textAlign: "center", fontFamily: "sans-serif" }}>
      <div style={{ fontSize: 70 }}>✅</div>
      <h1>Order Mil Gaya!</h1>
      <p>Shukriya {name || "Dost"}! Aapka order Kitchen me chala gaya hai.</p>
      <div style={{ background: "#fef3c7", padding: 15, borderRadius: 12, margin: "20px 0" }}>
        <b>Table {table}</b> <br /> Total: <b>Rs. {total}</b> <br /> Order No: #{orderNo}
      </div>
      <p style={{ color: "#666" }}>Kuch der me khana aa jayega. 🍽️</p>
      <button onClick={() => { setDone(false); setCart({}); }} style={{ padding: "12px 20px", background: "#ea580c", color: "white", border: "none", borderRadius: 10, fontSize: 16 }}>Naya Order Karein</button>
    </div>
  );

  return (
    <div style={{ maxWidth: 480, margin: "0 auto", padding: 16, fontFamily: "sans-serif", background: "#fff7ed", minHeight: "100vh" }}>
      <div style={{ textAlign: "center", background: "#ea580c", color: "white", padding: 20, borderRadius: 16 }}>
        <h1 style={{ margin: 0 }}>🍽️ Al-Rehman Biryani</h1>
        <p style={{ margin: "5px 0 0" }}>Apna Order Khud Karein</p>
      </div>

      <div style={{ display: "flex", gap: 10, margin: "15px 0" }}>
        <div style={{ flex: 1, background: "white", padding: 10, borderRadius: 10 }}>
          <label>Table No:</label><br />
          <select value={table} onChange={e => setTable(e.target.value)} style={{ width: "100%", padding: 8, fontSize: 16, marginTop: 5 }}>
            {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>Table {n}</option>)}
          </select>
        </div>
        <div style={{ flex: 1, background: "white", padding: 10, borderRadius: 10 }}>
          <label>Aapka Naam:</label><br />
          <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Ahmed" style={{ width: "100%", padding: 8, fontSize: 16, marginTop: 5, boxSizing: "border-box" }} />
        </div>
      </div>

      {MENU.map(item => (
        <div key={item.id} style={{ background: "white", padding: 12, borderRadius: 12, display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div><b>{item.name}</b><br /><span style={{ color: "#666", fontSize: 13 }}>{item.cat}</span><br /><b style={{ color: "#ea580c" }}>Rs. {item.price}</b></div>
          {cart[item.id] ? (
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <button onClick={() => remove(item.id)} style={{ width: 32, height: 32, borderRadius: "50%", border: "1px solid #ddd", fontSize: 18 }}>-</button>
              <b>{cart[item.id]}</b>
              <button onClick={() => add(item.id)} style={{ width: 32, height: 32, borderRadius: "50%", background: "#ea580c", color: "white", border: "none", fontSize: 18 }}>+</button>
            </div>
          ) : (
            <button onClick={() => add(item.id)} style={{ padding: "8px 18px", background: "#ea580c", color: "white", border: "none", borderRadius: 20, fontWeight: "bold" }}>ADD +</button>
          )}
        </div>
      ))}

      <div style={{ position: "sticky", bottom: 10, background: "white", padding: 15, borderRadius: 15, boxShadow: "0 4px 20px rgba(0,0,0,0.15)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}><b>{count} Items - Table {table}</b><b>Rs. {total}</b></div>
        <button onClick={placeOrder} style={{ width: "100%", padding: 14, background: count === 0 ? "#ccc" : "#16a34a", color: "white", border: "none", borderRadius: 10, fontSize: 17, fontWeight: "bold" }}>✅ Order Bhejo - Rs. {total}</button>
      </div>
    </div>
  );
}

export default function Page() {
  return <Suspense><MenuPage /></Suspense>;
}