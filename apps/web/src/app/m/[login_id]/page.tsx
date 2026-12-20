"use client";
import { useState, useEffect } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { supabase } from "../../../lib/supabaseclient";

export default function CustomerMenu() {
  const params = useParams();
  const searchParams = useSearchParams();
  const loginId = params.login_id as string;

  const [restaurant, setRestaurant] = useState<any>(null);
  const [menuItems, setMenuItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [tableNo, setTableNo] = useState("T1");
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [orderType, setOrderType] = useState("Dine-In");
  const [cart, setCart] = useState<any[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<any>(null);
  const [orderStatus, setOrderStatus] = useState("Pending");

  useEffect(() => {
    const t = searchParams.get("table");
    if (t) setTableNo(t.startsWith("T") ? t : "T" + t);
    const type = searchParams.get("type");
    if (type === "delivery") setOrderType("Delivery");
  }, [searchParams]);

  useEffect(() => {
    const load = async () => {
      const { data: rest } = await supabase.from("restaurants").select("*").eq("login_id", loginId).single();
      if (rest) {
        setRestaurant(rest);
        const { data: items } = await supabase.from("menu_items").select("*").eq("restaurant_id", rest.id);
        if (items) setMenuItems(items);
      }
      setLoading(false);
    };
    if (loginId) load();
  }, [loginId]);

  useEffect(() => {
    if (!placedOrder?.id) return;
    const timer = setInterval(async () => {
      const { data } = await supabase.from("orders").select("status").eq("id", placedOrder.id).single();
      if (data?.status) setOrderStatus(data.status);
    }, 5000);
    return () => clearInterval(timer);
  }, [placedOrder]);

  const addToCart = (item: any) => setCart([...cart, item]);
  const removeFromCart = (i: number) => { const c = [...cart]; c.splice(i, 1); setCart(c); };
  const total = cart.reduce((s, it) => s + Number(it.price || 0), 0);

  const useMyLocation = () => {
    if (!navigator.geolocation) return alert("Location not supported!");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setAddress("https://maps.google.com/?q=" + pos.coords.latitude + "," + pos.coords.longitude);
        alert("Location Pin Lag Gaya!");
      },
      () => alert("Location allow karein, phir dobara try karein!")
    );
  };

  const placeOrder = async () => {
    if (cart.length === 0) return alert("Cart is empty!");
    if (!customerName) return alert("Please enter your name!");
    if (orderType === "Delivery") {
      if (!phone) return alert("Phone Number Lazmi Hai For Delivery!");
      if (!address) return alert("Address Lazmi Hai For Delivery!");
    }
    const orderData: any = {
      restaurant_id: restaurant.id,
      table_no: orderType === "Delivery" ? "Delivery" : tableNo,
      customer_name: customerName,
      phone: orderType === "Delivery" ? phone : "",
      address: orderType === "Delivery" ? address : "",
      order_type: orderType,
      items: cart,
      total: total,
      status: "Pending",
    };
    const { data, error } = await supabase.from("orders").insert([orderData]).select().single();
    if (error) return alert("Order Error: " + error.message);
    setPlacedOrder(data);
    setOrderStatus("Pending");
    setCart([]); setShowCart(false);
  };

  const sendWhatsApp = () => {
    if (!placedOrder) return;
    const msg = `New Order - ${restaurant.name}%0AName: ${customerName}%0A${orderType === "Delivery" ? "Delivery" : "Table: " + tableNo}%0A${placedOrder.items?.map((i: any) => i.name + " - Rs " + i.price).join("%0A")}%0ATotal: Rs ${placedOrder.total}%0AStatus: ${orderStatus}`;
    const waNumber = restaurant.phone || restaurant.whatsapp || "";
    if (!waNumber) return alert("Restaurant WhatsApp number not added yet!");
    window.open(`https://wa.me/${waNumber}?text=${msg}`, "_blank");
  };

  if (loading) return <p style={{ padding: 20 }}>Loading Menu...</p>;
  if (!restaurant) return <p style={{ padding: 20 }}>Restaurant Not Found!</p>;

  if (placedOrder) {
    return (
      <div style={{ padding: 20, maxWidth: 500, margin: "auto", fontFamily: "sans-serif", textAlign: "center" }}>
        <h1>✅ Order Placed!</h1>
        <h2 style={{ background: "#000", color: "#fff", padding: 12 }}>{orderType === "Delivery" ? "HOME DELIVERY" : "TABLE " + tableNo}</h2>
        <h3 style={{ color: "#16a34a" }}>Status: {orderStatus}</h3>
        <p>{orderStatus === "Pending" ? "⏳ Restaurant ne order dekh liya hai, wait karein..." : orderStatus === "Preparing" ? "👨‍🍳 Khana Ban Raha Hai..." : orderStatus === "Ready" ? "🎉 Khana Tayyar Hai!" : orderStatus}</p>
        <div style={{ border: "2px solid black", padding: 15, textAlign: "left" }}>
          <h3>Bill - {restaurant.name}</h3>
          <p>Name: {customerName}</p>
          {orderType === "Delivery" && <><p>Phone: {phone}</p><p>Address: {address}</p></>}
          <hr />
          {placedOrder.items?.map((it: any, i: number) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between" }}><span>{it.name}</span><span>Rs {it.price}</span></div>
          ))}
          <hr />
          <h3 style={{ display: "flex", justifyContent: "space-between" }}><span>Total</span><span>Rs {placedOrder.total}</span></h3>
        </div>
        <button onClick={sendWhatsApp} style={{ width: "100%", padding: 12, background: "#25D366", color: "white", fontSize: 18, border: "none", marginTop: 15 }}>Send Order on WhatsApp</button>
        <button onClick={() => { setPlacedOrder(null); setCustomerName(""); setPhone(""); setAddress(""); }} style={{ width: "100%", padding: 12, background: "black", color: "white", fontSize: 16, border: "none", marginTop: 10 }}>Order More</button>
      </div>
    );
  }

  return (
    <div style={{ padding: 15, maxWidth: 600, margin: "auto", fontFamily: "sans-serif" }}>
      <h1 style={{ textAlign: "center" }}>{restaurant.name}</h1>
      <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
        <button onClick={() => setOrderType("Dine-In")} style={{ flex: 1, padding: 12, background: orderType === "Dine-In" ? "black" : "#eee", color: orderType === "Dine-In" ? "white" : "black", border: "none", fontSize: 16 }}>🍽️ Dine-In - Table</button>
        <button onClick={() => setOrderType("Delivery")} style={{ flex: 1, padding: 12, background: orderType === "Delivery" ? "black" : "#eee", color: orderType === "Delivery" ? "white" : "black", border: "none", fontSize: 16 }}>🛵 Home Delivery</button>
      </div>
      {orderType === "Dine-In" ? (
        <p style={{ textAlign: "center", background: "#000", color: "#fff", padding: 10, fontSize: 20, fontWeight: "bold" }}>TABLE {tableNo}</p>
      ) : (
        <p style={{ textAlign: "center", background: "#16a34a", color: "#fff", padding: 10, fontSize: 18, fontWeight: "bold" }}>HOME DELIVERY</p>
      )}
      <input placeholder="Enter Your Name *" value={customerName} onChange={(e) => setCustomerName(e.target.value)} style={{ width: "100%", padding: 12, fontSize: 16, marginBottom: 10, boxSizing: "border-box" }} />
      {orderType === "Delivery" && (
        <>
          <input placeholder="Phone Number * - Lazmi Hai" value={phone} onChange={(e) => setPhone(e.target.value)} style={{ width: "100%", padding: 12, fontSize: 16, marginBottom: 10, boxSizing: "border-box" }} />
          <button type="button" onClick={useMyLocation} style={{ width: "100%", padding: 12, background: "#2563eb", color: "white", fontSize: 16, border: "none", marginBottom: 10 }}>📍 Map Se Location Pin Lagao</button>
          <textarea placeholder="Full Address * - Ya khud likhein" value={address} onChange={(e) => setAddress(e.target.value)} style={{ width: "100%", padding: 12, fontSize: 16, marginBottom: 10, boxSizing: "border-box", height: 70 }} />
        </>
      )}
      {menuItems.length === 0 && <p>No menu items yet. Please ask restaurant.</p>}
      {menuItems.map((item: any, i: number) => (
        <div key={i} style={{ border: "1px solid #ddd", padding: 12, marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div><b>{item.name}</b><p style={{ margin: 0, color: "#666" }}>{item.description || item.category || ""}</p><b>Rs {item.price}</b></div>
          <button onClick={() => addToCart(item)} style={{ padding: "8px 15px", background: "#16a34a", color: "white", border: "none", fontSize: 16 }}>Add +</button>
        </div>
      ))}
      {cart.length > 0 && <button onClick={() => setShowCart(!showCart)} style={{ width: "100%", padding: 15, background: "black", color: "white", fontSize: 18, border: "none" }}>View Cart ({cart.length}) - Rs {total}</button>}
      {showCart && (
        <div style={{ border: "2px solid black", padding: 15, marginTop: 15 }}>
          <h3>Your Order - {orderType === "Delivery" ? "Delivery" : tableNo}</h3>
          {cart.map((item: any, i: number) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}><span>{item.name} - Rs {item.price}</span><button onClick={() => removeFromCart(i)}>Remove</button></div>
          ))}
          <h3>Total: Rs {total}</h3>
          <button onClick={placeOrder} style={{ width: "100%", padding: 12, background: "#16a34a", color: "white", fontSize: 18, border: "none" }}>Place Order</button>
        </div>
      )}
    </div>
  );
}