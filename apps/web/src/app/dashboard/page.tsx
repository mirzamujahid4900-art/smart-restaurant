"use client";

export default function DashboardPage() {
  return (
    <div style={{ padding: 20, maxWidth: 1000, margin: "0 auto" }}>
      <h1>Admin Dashboard</h1>
      <p>Welcome back, Admin!</p>

      <div style={{ display: "flex", gap: 16, marginTop: 20, flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 200, padding: 20, border: "1px solid #ddd", borderRadius: 12 }}>
          <h3>Today's Sales</h3>
          <h1>Rs. 45,000</h1>
          <p style={{ color: "green" }}>+12% from yesterday</p>
        </div>
        <div style={{ flex: 1, minWidth: 200, padding: 20, border: "1px solid #ddd", borderRadius: 12 }}>
          <h3>Total Orders</h3>
          <h1>128</h1>
          <p style={{ color: "green" }}>+8 new orders</p>
        </div>
        <div style={{ flex: 1, minWidth: 200, padding: 20, border: "1px solid #ddd", borderRadius: 12 }}>
          <h3>Active Tables</h3>
          <h1>14 / 20</h1>
          <p>6 tables free</p>
        </div>
      </div>

      <div style={{ marginTop: 24, padding: 20, border: "1px solid #ddd", borderRadius: 12 }}>
        <h3>Recent Orders</h3>
        <p>Order #101 - Table 5 - Rs. 2,500 - Preparing</p>
        <p>Order #102 - Table 2 - Rs. 1,800 - Served</p>
        <p>Order #103 - Table 8 - Rs. 3,200 - Preparing</p>
      </div>

      <a href="/" style={{ display: "inline-block", marginTop: 20 }}>← Back to Home</a>
    </div>
  );
}