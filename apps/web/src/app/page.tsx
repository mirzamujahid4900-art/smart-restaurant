"use client";
import { useState, useEffect } from "react";

const INITIAL_MENU = [
  { id: 1, name: "Chicken Biryani", price: 350, cat: "Biryani" },
  { id: 2, name: "Beef Biryani", price: 450, cat: "Biryani" },
  { id: 3, name: "Chicken Karahi", price: 1200, cat: "Karahi" },
  { id: 4, name: "Chicken Tikka", price: 650, cat: "BBQ" },
  { id: 5, name: "Zinger Burger", price: 550, cat: "Fast Food" },
  { id: 6, name: "Chicken Pizza", price: 900, cat: "Fast Food" },
  { id: 7, name: "Cold Drink", price: 120, cat: "Drinks" },
  { id: 8, name: "Mint Margarita", price: 250, cat: "Drinks" },
];

export default function Home() {
  const [restId, setRestId] = useState("");
  const [pass, setPass] = useState("");
  const [loggedIn, setLoggedIn] = useState("");
  const [error, setError] = useState("");
  const [cart, setCart] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([
    { table: "Table 2", item: "Biryani", status: "Cooking" },
    { table: "Table 1", item: "Pizza", status: "New" },
  ]);
  const [table, setTable] = useState("Table 3");
  const [bill, setBill] = useState<any>(null);
  const [showQR, setShowQR] = useState(false);
  const [isCustomer, setIsCustomer] = useState(false);
  const [MENU, setMENU] = useState(INITIAL_MENU);
  const [showMenuEdit, setShowMenuEdit] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newCat, setNewCat] = useState("Biryani");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("customer") === "true") {
      const t = params.get("table");
      if (t) setTable(t);
      setIsCustomer(true);
    }
  }, []);

  const login = () => {
    if (restId === "REST-101" && pass === "1234") { setLoggedIn("Bismillah Biryani House"); setError(""); }
    else if (restId === "ADMIN" && pass === "admin123") { setLoggedIn("ADMIN - Sab Restaurants"); setError(""); }
    else setError("Ghalat ID ya Password!");
  };

  const addToCart = (item: any) => setCart([...cart, item]);
  const total = cart.reduce((s, i) => s + i.price, 0);
  const placeOrder = () => {
    if (cart.length === 0) return;
    const newBill = { table, items: [...cart], total, date: new Date().toLocaleString(), billNo: Math.floor(1000 + Math.random() * 9000) };
    setOrders([...orders, { table: table, item: cart.map(c => c.name).join(", "), status: "New" }]);
    setBill(newBill);
    setCart([]);
  };

  const addNewItem = () => {
    if (!newName || !newPrice) { alert("Naam aur Price likho!"); return; }
    setMENU([...MENU, { id: Date.now(), name: newName, price: Number(newPrice), cat: newCat }]);
    setNewName(""); setNewPrice(""); alert("Naya Item Add Ho Gaya! ✅");
  };

  const deleteItem = (id: number) => {
    if (confirm("Delete karna hai?")) setMENU(MENU.filter(m => m.id !== id));
  };

  if (isCustomer) {
    return (
      <div style={{ fontFamily: "Arial", background: "#0F172A", color: "#fff", minHeight: "100vh", padding: "15px" }}>
        <h1 style={{ textAlign: "center" }}>🍽️ Bismillah Biryani House</h1>
        <p style={{ textAlign: "center", color: "#22C55E" }}>Welcome! - {table} - Apna Order Select Karein</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginTop: "15px" }}>
          {MENU.map(m => (
            <div key={m.id} style={{ background: "#1E293B", padding: "12px", borderRadius: "12px" }}>
              <b>{m.name}</b><p style={{ color: "#94A3B8", fontSize: "12px" }}>{m.cat}</p>
              <p style={{ color: "#F97316", fontWeight: "bold" }}>Rs. {m.price}</p>
              <button onClick={() => addToCart(m)} style={{ width: "100%", background: "#22C55E", color: "#fff", border: "none", padding: "8px", borderRadius: "8px", fontWeight: "bold" }}>+ Add</button>
            </div>
          ))}
        </div>
        <div style={{ background: "#F97316", padding: "15px", borderRadius: "15px", marginTop: "20px" }}>
          <h3>🧺 Aapka Order - {table} ({cart.length})</h3>
          {cart.map((c, i) => <p key={i}>• {c.name} - Rs. {c.price}</p>)}
          <h2>Total: Rs. {total}</h2>
          <button onClick={() => { if(cart.length>0){ alert("Order Kitchen Ko Bhej Diya Gaya! ✅ Waiter Aa Raha Hai"); setCart([]); } }} style={{ width: "100%", background: "#fff", color: "#000", border: "none", padding: "12px", borderRadius: "10px", fontWeight: "bold" }}>✅ Order Bhejo</button>
        </div>
        <button onClick={() => { setIsCustomer(false); window.location.href="/"; }} style={{ width: "100%", marginTop: "15px", background: "#334155", color: "#fff", border: "none", padding: "10px", borderRadius: "10px" }}>Staff Login Pe Jao</button>
      </div>
    );
  }

  if (!loggedIn) {
    return (
      <div style={{ fontFamily: "Arial", background: "#0F172A", color: "#fff", minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", padding: "20px" }}>
        <div style={{ background: "#1E293B", padding: "30px", borderRadius: "20px", width: "100%", maxWidth: "380px", textAlign: "center" }}>
          <h1>🍽️ Smart Restaurant</h1><p>Restaurant Login</p>
          <label style={{ display: "block", textAlign: "left", marginTop: "15px" }}>Restaurant ID</label>
          <input value={restId} onChange={(e) => setRestId(e.target.value)} placeholder="REST-101" style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "none", marginTop: "5px", color: "#000", background: "#fff", fontSize: "16px" }} />
          <label style={{ display: "block", textAlign: "left", marginTop: "12px" }}>Password</label>
          <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} placeholder="1234" style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "none", marginTop: "5px", color: "#000", background: "#fff", fontSize: "16px" }} />
          {error && <p style={{ color: "#F87171" }}>{error}</p>}
          <button onClick={login} style={{ width: "100%", background: "#F97316", color: "#fff", border: "none", padding: "12px", borderRadius: "10px", marginTop: "15px", fontWeight: "bold", fontSize: "16px" }}>Login →</button>
          <button onClick={() => setIsCustomer(true)} style={{ width: "100%", background: "#22C55E", color: "#fff", border: "none", padding: "12px", borderRadius: "10px", marginTop: "10px", fontWeight: "bold" }}>📱 Customer Hoon - Menu Dekho</button>
          <p style={{ fontSize: "12px", color: "#94A3B8", marginTop: "15px" }}>Demo: REST-101 / 1234 | ADMIN / admin123</p>
        </div>
      </div>
    );
  }

  if (bill) {
    return (
      <div style={{ fontFamily: "Arial", background: "#0F172A", color: "#fff", minHeight: "100vh", display: "flex", justifyContent: "center", padding: "20px" }}>
        <div style={{ background: "#fff", color: "#000", padding: "25px", borderRadius: "15px", width: "100%", maxWidth: "380px", height: "fit-content" }}>
          <h2 style={{ textAlign: "center" }}>🍽️ {loggedIn}</h2>
          <p style={{ textAlign: "center", fontSize: "13px" }}>Jhelum - Smart Restaurant System</p><hr />
          <p><b>Bill No:</b> #{bill.billNo}</p><p><b>Table:</b> {bill.table}</p><p><b>Date:</b> {bill.date}</p><hr />
          {bill.items.map((it: any, i: number) => (<div key={i} style={{ display: "flex", justifyContent: "space-between" }}><span>{it.name}</span><span>Rs. {it.price}</span></div>))}
          <hr /><div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold", fontSize: "18px" }}><span>Total</span><span>Rs. {bill.total}</span></div>
          <p style={{ textAlign: "center", marginTop: "15px" }}>Shukriya! Phir Tashreef Layein ❤️</p>
          <button onClick={() => window.print()} style={{ width: "100%", background: "#0F172A", color: "#fff", border: "none", padding: "12px", borderRadius: "10px", fontWeight: "bold", marginTop: "10px" }}>🖨️ Print / Save PDF</button>
          <button onClick={() => setBill(null)} style={{ width: "100%", background: "#22C55E", color: "#fff", border: "none", padding: "12px", borderRadius: "10px", fontWeight: "bold", marginTop: "10px" }}>✅ Wapis Dashboard Pe Jao</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "Arial", background: "#0F172A", color: "#fff", minHeight: "100vh", padding: "15px" }}>
      <h1>🍽️ {loggedIn}</h1>
      <p style={{ color: "#22C55E" }}>● LIVE - ACTIVE ✅</p>

      <div style={{ background: "#1E293B", padding: "15px", borderRadius: "15px", marginTop: "15px", textAlign: "center" }}>
        <h3>📷 QR Code - Table Ke Liye</h3>
        {!showQR ? (
          <button onClick={() => setShowQR(true)} style={{ width: "100%", background: "#8B5CF6", color: "#fff", border: "none", padding: "12px", borderRadius: "10px", fontWeight: "bold" }}>QR Code Dikhao</button>
        ) : (
          <div>
            <p>{table} Ka QR - Customer Scan Karega</p>
            <img src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(`https://smart-restaurant-chi-six.vercel.app/?customer=true&table=${table}`)}`} alt="QR" style={{ background: "#fff", padding: "10px", borderRadius: "10px" }} />
            <p style={{ fontSize: "12px", color: "#94A3B8" }}>Is ko Print karke {table} pe laga do</p>
            <button onClick={() => window.print()} style={{ background: "#fff", color: "#000", border: "none", padding: "8px 15px", borderRadius: "8px", fontWeight: "bold", marginRight: "5px" }}>🖨️ Print QR</button>
            <button onClick={() => setShowQR(false)} style={{ background: "#EF4444", color: "#fff", border: "none", padding: "8px 15px", borderRadius: "8px" }}>Band Karo</button>
          </div>
        )}
      </div>

      {/* MENU EDIT - NAYA */}
      <div style={{ background: "#F59E0B", padding: "15px", borderRadius: "15px", marginTop: "15px" }}>
        <h3 style={{ color: "#000" }}>⚙️ Admin Panel - Menu Edit</h3>
        {!showMenuEdit ? (
          <button onClick={() => setShowMenuEdit(true)} style={{ width: "100%", background: "#000", color: "#fff", border: "none", padding: "12px", borderRadius: "10px", fontWeight: "bold" }}>Menu Edit Karo</button>
        ) : (
          <div style={{ background: "#fff", color: "#000", padding: "12px", borderRadius: "10px", marginTop: "10px" }}>
            <p><b>Naya Khana Add Karo:</b></p>
            <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Naam - Chicken Shawarma" style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #ccc", marginTop: "5px" }} />
            <input value={newPrice} onChange={(e) => setNewPrice(e.target.value)} placeholder="Price - 300" type="number" style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #ccc", marginTop: "8px" }} />
            <select value={newCat} onChange={(e) => setNewCat(e.target.value)} style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #ccc", marginTop: "8px" }}>
              <option>Biryani</option><option>Karahi</option><option>BBQ</option><option>Fast Food</option><option>Drinks</option><option>Chinese</option>
            </select>
            <button onClick={addNewItem} style={{ width: "100%", background: "#22C55E", color: "#fff", border: "none", padding: "11px", borderRadius: "8px", fontWeight: "bold", marginTop: "10px" }}>➕ Add Karo</button>
            <hr />
            <p><b>Menu List - Delete / Price Badlo:</b></p>
            {MENU.map(m => (
              <div key={m.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #eee", padding: "8px 0" }}>
                <span><b>{m.name}</b> - Rs. <input type="number" value={m.price} onChange={(e) => setMENU(MENU.map(x => x.id === m.id ? { ...x, price: Number(e.target.value) } : x))} style={{ width: "70px", padding: "5px", borderRadius: "5px", border: "1px solid #ccc" }} /></span>
                <button onClick={() => deleteItem(m.id)} style={{ background: "#EF4444", color: "#fff", border: "none", padding: "5px 10px", borderRadius: "6px" }}>❌</button>
              </div>
            ))}
            <button onClick={() => setShowMenuEdit(false)} style={{ width: "100%", background: "#000", color: "#fff", border: "none", padding: "10px", borderRadius: "8px", marginTop: "10px" }}>Band Karo</button>
          </div>
        )}
      </div>

      <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
        <div style={{ background: "#1E293B", padding: "15px", borderRadius: "12px", flex: 1 }}><p>💰 Sale</p><h2>Rs. {14700 + total}</h2></div>
        <div style={{ background: "#1E293B", padding: "15px", borderRadius: "12px", flex: 1 }}><p>🧾 Orders</p><h2>{34 + orders.length - 2}</h2></div>
      </div>
      <div style={{ background: "#1E293B", padding: "15px", borderRadius: "15px", marginTop: "15px" }}>
        <h3>🪑 Table Select Karo</h3>
        <select value={table} onChange={(e) => setTable(e.target.value)} style={{ width: "100%", padding: "10px", borderRadius: "8px", color: "#000", fontSize: "16px" }}>
          <option>Table 1</option><option>Table 2</option><option>Table 3</option><option>Table 4</option><option>Table 5</option><option>Table 6</option>
        </select>
      </div>
      <h3 style={{ marginTop: "20px" }}>📋 Menu - Add Karo</h3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
        {MENU.map(m => (
          <div key={m.id} style={{ background: "#1E293B", padding: "12px", borderRadius: "12px" }}>
            <b>{m.name}</b><p style={{ color: "#94A3B8", fontSize: "12px" }}>{m.cat}</p>
            <p style={{ color: "#F97316", fontWeight: "bold" }}>Rs. {m.price}</p>
            <button onClick={() => addToCart(m)} style={{ width: "100%", background: "#22C55E", color: "#fff", border: "none", padding: "8px", borderRadius: "8px", fontWeight: "bold" }}>+ Add</button>
          </div>
        ))}
      </div>
      <div style={{ background: "#F97316", padding: "15px", borderRadius: "15px", marginTop: "20px" }}>
        <h3>🧺 Cart - {table} ({cart.length} items)</h3>
        {cart.map((c, i) => <p key={i}>• {c.name} - Rs. {c.price}</p>)}
        <h2>Total: Rs. {total}</h2>
        <button onClick={placeOrder} style={{ width: "100%", background: "#fff", color: "#000", border: "none", padding: "12px", borderRadius: "10px", fontWeight: "bold", fontSize: "16px" }}>✅ Order Place Karo - Bill Banao</button>
      </div>
      <div style={{ background: "#1E293B", padding: "15px", borderRadius: "15px", marginTop: "15px" }}>
        <h3>👨‍🍳 Live Orders</h3>
        {orders.map((o, i) => <p key={i}>• {o.table} - {o.item} - {o.status}</p>)}
      </div>
      <button onClick={() => setLoggedIn("")} style={{ marginTop: "15px", background: "#EF4444", color: "#fff", border: "none", padding: "10px 20px", borderRadius: "10px" }}>Logout</button>
    </div>
  );
}