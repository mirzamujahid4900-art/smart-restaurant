"use client";
import { useState, useEffect } from "react";

export default function AdminPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [role, setRole] = useState("Cashier");
  const [password, setPassword] = useState("");

  useEffect(() => {
    setUsers(JSON.parse(localStorage.getItem("users") || "[]"));
  }, []);

  function save(list: any[]) {
    setUsers(list);
    localStorage.setItem("users", JSON.stringify(list));
  }

  function addUser() {
    if (!name || !password) { alert("Name aur Password likho"); return; }
    const u = { id: Date.now(), name, role, password };
    save([...users, u]);
    setName(""); setPassword(""); setRole("Cashier");
    alert("Staff Add Ho Gaya!");
  }

  function del(id: number) {
    if (!confirm("Delete karna hai?")) return;
    save(users.filter((u: any) => u.id !== id));
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f6f6f6", padding: 20 }}>
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        <h1 style={{ fontSize: 28, fontWeight: 800 }}>👨‍💼 Admin - Staff Manager</h1>
        <p style={{ color: "#666" }}>Owner yahan se Staff banayega</p>

        <div style={{ background: "white", padding: 20, borderRadius: 16, marginTop: 16, display: "flex", flexDirection: "column", gap: 10 }}>
          <h3>Naya Staff Add Karo</h3>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Staff Name - jaise Ali" style={{ padding: 12, borderRadius: 8, border: "1px solid #ddd" }} />
          <select value={role} onChange={(e) => setRole(e.target.value)} style={{ padding: 12, borderRadius: 8, border: "1px solid #ddd" }}>
            <option>Cashier</option>
            <option>Waiter</option>
            <option>Kitchen</option>
            <option>Manager</option>
          </select>
          <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password - jaise 1111" style={{ padding: 12, borderRadius: 8, border: "1px solid #ddd" }} />
          <button onClick={addUser} style={{ background: "black", color: "white", padding: 14, border: "none", borderRadius: 10, fontWeight: 800, cursor: "pointer" }}>+ Staff Add Karo</button>
        </div>

        <h3 style={{ marginTop: 20 }}>Total Staff: {users.length}</h3>
        {users.length === 0 && <p style={{ color: "#888" }}>Abhi koi Staff nahi hai. Upar se add karo.</p>}
        {users.map((u: any) => (
          <div key={u.id} style={{ background: "white", padding: 16, borderRadius: 12, marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontWeight: 800 }}>{u.name}</div>
              <div style={{ color: "#666", fontSize: 13 }}>Role: {u.role} | Password: {u.password}</div>
            </div>
            <button onClick={() => del(u.id)} style={{ background: "#fee2e2", color: "#dc2626", border: "none", padding: "8px 14px", borderRadius: 8, fontWeight: 700, cursor: "pointer" }}>Delete</button>
          </div>
        ))}

        <a href="/dashboard" style={{ display: "block", textAlign: "center", marginTop: 20, color: "black", fontWeight: 700 }}>← Dashboard pe wapis</a>
      </div>
    </div>
  );
}