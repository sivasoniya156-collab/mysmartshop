import { useState } from "react";

const initialProducts = [
  { id: 1, name: "Wireless Headphones", price: 1999, stock: 15, emoji: "🎧", category: "Electronics" },
  { id: 2, name: "Smart Watch", price: 2999, stock: 8, emoji: "⌚", category: "Electronics" },
  { id: 3, name: "Running Shoes", price: 2499, stock: 20, emoji: "👟", category: "Fashion" },
  { id: 4, name: "Backpack", price: 1299, stock: 3, emoji: "🎒", category: "Fashion" },
  { id: 5, name: "Coffee Mug", price: 499, stock: 30, emoji: "☕", category: "Home" },
  { id: 6, name: "Desk Lamp", price: 899, stock: 0, emoji: "💡", category: "Home" },
];

export default function App() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const [signupName, setSignupName] = useState("");
  const [loginMode, setLoginMode] = useState("customer"); // customer or admin

  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [view, setView] = useState("shop");
  const [search, setSearch] = useState("");
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newStock, setNewStock] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  function handleLogin() {
    // ADMIN LOGIN - only in admin mode
    if (loginMode === "admin") {
      if (email === "admin@shop.com" && password === "admin123") {
        setUser({ name: "Admin", email, role: "admin" });
        setView("admin");
        setLoginError("");
      } else {
        setLoginError("❌ Wrong Admin Email / Password!");
      }
      return;
    }
    // CUSTOMER LOGIN
    if (email === "user@shop.com" && password === "user123") {
      setUser({ name: "Customer", email, role: "customer" });
      setView("shop");
      setLoginError("");
    } else if (isSignup && email && password) {
      setUser({ name: signupName || "New User", email, role: "customer" });
      setView("shop");
      setLoginError("");
    } else if (!isSignup && email && password) {
      // Customer normal login - any email with password allowed for demo
      // But Admin email cannot login as customer
      if (email === "admin@shop.com") {
        setLoginError("❌ Admin cannot login here. Use Admin Login below.");
      } else {
        setUser({ name: email.split("@")[0], email, role: "customer" });
        setView("shop");
        setLoginError("");
      }
    } else {
      setLoginError("❌ Please enter Email & Password!");
    }
  }

  function handleLogout() {
    setUser(null);
    setCart([]);
    setEmail("");
    setPassword("");
    setLoginMode("customer");
  }

  // ============ LOGIN PAGE ============
  if (!user) {
    return (
      <div style={{ fontFamily: "sans-serif", minHeight: "100vh", background: "linear-gradient(135deg,#667eea,#764ba2)", display: "flex", justifyContent: "center", alignItems: "center", padding: 20 }}>
        <div style={{ background: "white", padding: 30, borderRadius: 20, width: "100%", maxWidth: 400, boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}>
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
  <h1 style={{ margin: "0", lineHeight: "1.1" }}>🛍️MyShop</h1>
  <p style={{ margin: "0", marginTop: "10px", fontSize: "16px", color: "#555" }}>
    E-Commerce • Order • Inventory
  </p>
</div>n

          {loginMode === "customer" ? (
            <>
              <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
                <button onClick={() => setIsSignup(false)} style={{ flex: 1, padding: 10, borderRadius: 10, border: "none", background: !isSignup ? "#007bff" : "#eee", color: !isSignup ? "white" : "black", cursor: "pointer", fontWeight: "bold" }}>Login</button>
                <button onClick={() => setIsSignup(true)} style={{ flex: 1, padding: 10, borderRadius: 10, border: "none", background: isSignup ? "#007bff" : "#eee", color: isSignup ? "white" : "black", cursor: "pointer", fontWeight: "bold" }}>Sign Up</button>
              </div>
              {isSignup && <input placeholder="Your Name" value={signupName} onChange={e => setSignupName(e.target.value)} style={{ width: "100%", padding: 12, marginBottom: 10, borderRadius: 10, border: "1px solid #ddd", boxSizing: "border-box" }} />}
              <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} style={{ width: "100%", padding: 12, marginBottom: 10, borderRadius: 10, border: "1px solid #ddd", boxSizing: "border-box" }} />
              <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} style={{ width: "100%", padding: 12, marginBottom: 10, borderRadius: 10, border: "1px solid #ddd", boxSizing: "border-box" }} />
              {loginError && <p style={{ color: "red", fontSize: 13, textAlign: "center" }}>{loginError}</p>}
              <button onClick={handleLogin} style={{ width: "100%", padding: 13, background: "#007bff", color: "white", border: "none", borderRadius: 10, fontSize: 16, fontWeight: "bold", cursor: "pointer" }}>{isSignup ? "Create Account →" : "Login →"}</button>
              <div style={{ background: "#f8f9fa", padding: 12, borderRadius: 10, marginTop: 15, fontSize: 13, textAlign: "center" }}>
                Demo Customer: <b style={{ color: "#28a745", cursor: "pointer" }} onClick={() => { setEmail("user@shop.com"); setPassword("user123"); setIsSignup(false); }}>user@shop.com / user123</b>
              </div>
              <button onClick={() => setUser({ name: "Guest", email: "guest", role: "customer" })} style={{ width: "100%", padding: 10, marginTop: 10, background: "white", border: "1px solid #ddd", borderRadius: 10, cursor: "pointer" }}>Continue as Guest →</button>
              <p onClick={() => { setLoginMode("admin"); setLoginError(""); setEmail(""); setPassword(""); }} style={{ textAlign: "center", fontSize: 12, color: "#999", cursor: "pointer", marginTop: 20 }}>Are you Staff? Admin Login →</p>
            </>
          ) : (
            <>
              <div style={{ background: "#fff3e0", padding: 12, borderRadius: 10, marginBottom: 15, fontSize: 13, textAlign: "center" }}>🔒 Staff Only - Customers cannot access</div>
              <input placeholder="Admin Email" value={email} onChange={e => setEmail(e.target.value)} style={{ width: "100%", padding: 12, marginBottom: 10, borderRadius: 10, border: "1px solid #ddd", boxSizing: "border-box" }} />
              <input placeholder="Admin Password" type="password" value={password} onChange={e => setPassword(e.target.value)} style={{ width: "100%", padding: 12, marginBottom: 10, borderRadius: 10, border: "1px solid #ddd", boxSizing: "border-box" }} />
              {loginError && <p style={{ color: "red", fontSize: 13, textAlign: "center" }}>{loginError}</p>}
              <button onClick={handleLogin} style={{ width: "100%", padding: 13, background: "#ff5722", color: "white", border: "none", borderRadius: 10, fontSize: 16, fontWeight: "bold", cursor: "pointer" }}>Admin Login →</button>
              <p onClick={() => { setLoginMode("customer"); setLoginError(""); setEmail(""); setPassword(""); }} style={{ textAlign: "center", fontSize: 13, color: "#007bff", cursor: "pointer", marginTop: 15 }}>← Back to Customer Login</p>
            </>
          )}
        </div>
      </div>
    );
  }

  // ============ MAIN APP ============
  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
  function addToCart(product) {
    if (product.stock === 0) return;
    const found = cart.find(c => c.id === product.id);
    if (found) {
      if (found.qty >= product.stock) { alert("Stock illa!"); return; }
      setCart(cart.map(c => c.id === product.id ? { ...c, qty: c.qty + 1 } : c));
    } else setCart([...cart, { ...product, qty: 1 }]);
  }
  function removeFromCart(id) { setCart(cart.filter(c => c.id !== id)); }
  function changeQty(id, delta) {
    setCart(cart.map(c => {
      if (c.id === id) {
        const newQty = c.qty + delta;
        if (newQty <= 0) return c;
        const prod = products.find(p => p.id === id);
        if (newQty > prod.stock) { alert("Stock illa!"); return c; }
        return { ...c, qty: newQty };
      } return c;
    }));
  }
  function placeOrder() {
    if (cart.length === 0) return;
    const newOrder = { id: Date.now(), items: cart, total: cart.reduce((s, c) => s + c.price * c.qty, 0), status: "Pending", date: new Date().toLocaleString(), customer: user.name };
    setOrders([newOrder, ...orders]);
    setProducts(products.map(p => { const item = cart.find(c => c.id === p.id); return item ? { ...p, stock: p.stock - item.qty } : p; }));
    setCart([]); setView("orders"); alert("Order Placed! 🎉 Stock Updated!");
  }
  function updateStatus(id, status) { setOrders(orders.map(o => o.id === id ? { ...o, status } : o)); }
  function restock(id, amount) { setProducts(products.map(p => p.id === id ? { ...p, stock: Math.max(0, p.stock + amount) } : p)); }
  function addProduct() {
    if (!newName || !newPrice) return;
    setProducts([...products, { id: Date.now(), name: newName, price: Number(newPrice), stock: Number(newStock) || 0, emoji: "📦", category: "New" }]);
    setNewName(""); setNewPrice(""); setNewStock("");
  }
  function deleteProduct(id) { setProducts(products.filter(p => p.id !== id)); }

  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const lowStockCount = products.filter(p => p.stock < 6 && p.stock > 0).length;
  const outStockCount = products.filter(p => p.stock === 0).length;
  const filteredOrders = filterStatus === "All" ? orders : orders.filter(o => o.status === filterStatus);
  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);

  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 1050, margin: "0 auto", padding: 20, background: "#f8f9fa", minHeight: "100vh" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" }}>
        
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <span style={{ background: "white", padding: "6px 12px", borderRadius: 20, fontSize: 13 }}>👤 {user.name} ({user.role})</span>
          <button onClick={handleLogout} style={{ padding: "8px 15px", background: "#ff4757", color: "white", border: "none", borderRadius: 20, cursor: "pointer" }}>Logout</button>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 10, margin: "20px 0" }}>
        <div style={{ background: "white", padding: 15, borderRadius: 12, textAlign: "center" }}><div style={{ fontSize: 24 }}>📦</div><b>{products.length}</b><p style={{ margin: 0, color: "#666" }}>Products</p></div>
        <div style={{ background: "white", padding: 15, borderRadius: 12, textAlign: "center" }}><div style={{ fontSize: 24 }}>🛒</div><b>{orders.length}</b><p style={{ margin: 0, color: "#666" }}>Orders</p></div>
        <div style={{ background: "white", padding: 15, borderRadius: 12, textAlign: "center" }}><div style={{ fontSize: 24 }}>💰</div><b>₹{totalRevenue}</b><p style={{ margin: 0, color: "#666" }}>Revenue</p></div>
        <div style={{ background: "#fff3cd", padding: 15, borderRadius: 12, textAlign: "center" }}><div style={{ fontSize: 24 }}>⚠️</div><b>{lowStockCount} Low / {outStockCount} Out</b><p style={{ margin: 0, color: "#666" }}>Stock Alert</p></div>
      </div>

      <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 20, flexWrap: "wrap" }}>
        <button onClick={() => setView("shop")} style={{ padding: "10px 20px", background: view === "shop" ? "#007bff" : "white", color: view === "shop" ? "white" : "black", border: "1px solid #ddd", borderRadius: 20, cursor: "pointer" }}>🛒 Shop</button>
        <button onClick={() => setView("cart")} style={{ padding: "10px 20px", background: view === "cart" ? "#007bff" : "white", color: view === "cart" ? "white" : "black", border: "1px solid #ddd", borderRadius: 20, cursor: "pointer" }}>Cart ({cart.reduce((s, c) => s + c.qty, 0)})</button>
        <button onClick={() => setView("orders")} style={{ padding: "10px 20px", background: view === "orders" ? "#007bff" : "white", color: view === "orders" ? "white" : "black", border: "1px solid #ddd", borderRadius: 20, cursor: "pointer" }}>📦 Orders ({orders.length})</button>
        {user.role === "admin" && <button onClick={() => setView("admin")} style={{ padding: "10px 20px", background: view === "admin" ? "#ff5722" : "white", color: view === "admin" ? "white" : "black", border: "1px solid #ddd", borderRadius: 20, cursor: "pointer" }}>⚙️ Inventory</button>}
      </div>

      {view === "shop" && <>
        <input placeholder="🔍 Search products..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: "100%", padding: 12, borderRadius: 10, border: "1px solid #ddd", marginBottom: 20, boxSizing: "border-box" }} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 15 }}>
          {filtered.map(p => (
            <div key={p.id} style={{ background: "white", padding: 15, borderRadius: 15, textAlign: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
              <div style={{ fontSize: 50 }}>{p.emoji}</div>
              <h3 style={{ margin: "10px 0 5px" }}>{p.name}</h3>
              <p style={{ color: "#666", margin: 0 }}>{p.category}</p>
              <p style={{ fontSize: 20, fontWeight: "bold", color: "#007bff" }}>₹{p.price}</p>
              <p style={{ color: p.stock === 0 ? "red" : p.stock < 6 ? "orange" : "green", fontWeight: "bold" }}>{p.stock === 0 ? "❌ Out of Stock" : p.stock < 6 ? `⚠️ Low Stock - Only ${p.stock} left` : `✅ In Stock - ${p.stock}`}</p>
              <button onClick={() => addToCart(p)} disabled={p.stock === 0} style={{ width: "100%", padding: 10, background: p.stock === 0 ? "#ccc" : "#28a745", color: "white", border: "none", borderRadius: 8, cursor: "pointer" }}>Add to Cart</button>
            </div>
          ))}
        </div>
      </>}

      {view === "cart" && <div style={{ background: "white", padding: 20, borderRadius: 15 }}>
        <h2>🛒 Your Cart</h2>
        {cart.length === 0 ? <p>Cart empty.</p> : <>
          {cart.map(c => (
            <div key={c.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #eee" }}>
              <span>{c.emoji} {c.name}</span>
              <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
                <button onClick={() => changeQty(c.id, -1)} style={{ padding: "5px 10px", cursor: "pointer" }}>-</button><b>{c.qty}</b><button onClick={() => changeQty(c.id, 1)} style={{ padding: "5px 10px", cursor: "pointer" }}>+</button>
                <span>₹{c.price * c.qty}</span>
                <button onClick={() => removeFromCart(c.id)} style={{ background: "#ff4757", color: "white", border: "none", padding: "5px 10px", borderRadius: 5, cursor: "pointer" }}>❌</button>
              </div>
            </div>
          ))}
          <h3 style={{ textAlign: "right" }}>Total: ₹{total}</h3>
          <button onClick={placeOrder} style={{ width: "100%", padding: 15, background: "#007bff", color: "white", border: "none", borderRadius: 10, fontSize: 16, cursor: "pointer" }}>Place Order →</button>
        </>}
      </div>}

      {view === "orders" && <div>
        <div style={{ display: "flex", gap: 10, marginBottom: 15 }}>
          {["All", "Pending", "Shipped", "Delivered"].map(s => (<button key={s} onClick={() => setFilterStatus(s)} style={{ padding: "8px 15px", borderRadius: 20, border: "1px solid #ddd", background: filterStatus === s ? "#007bff" : "white", color: filterStatus === s ? "white" : "black", cursor: "pointer" }}>{s}</button>))}
        </div>
        {filteredOrders.length === 0 ? <p style={{ background: "white", padding: 20, borderRadius: 15 }}>Order illa.</p> : filteredOrders.map(o => (
          <div key={o.id} style={{ background: "white", padding: 15, borderRadius: 15, marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}><b>Order #{o.id.toString().slice(-5)} - {o.customer}</b><span style={{ background: o.status === "Pending" ? "#fff3cd" : o.status === "Shipped" ? "#cce5ff" : "#d4edda", padding: "4px 10px", borderRadius: 20 }}>{o.status}</span></div>
            <p style={{ color: "#666" }}>{o.date} | Total: ₹{o.total}</p>
            <p>{o.items.map(i => `${i.emoji} ${i.name} x ${i.qty}`).join(", ")}</p>
            {user.role === "admin" && <div style={{ display: "flex", gap: 5 }}>
              <button onClick={() => updateStatus(o.id, "Pending")} style={{ padding: "5px 10px", cursor: "pointer" }}>Pending</button>
              <button onClick={() => updateStatus(o.id, "Shipped")} style={{ padding: "5px 10px", cursor: "pointer" }}>Shipped</button>
              <button onClick={() => updateStatus(o.id, "Delivered")} style={{ padding: "5px 10px", cursor: "pointer" }}>Delivered</button>
            </div>}
          </div>
        ))}
      </div>}

      {view === "admin" && user.role === "admin" && <div style={{ background: "white", padding: 20, borderRadius: 15 }}>
        <h2>⚙️ Inventory Management</h2>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 20 }}>
          <input placeholder="Product Name" value={newName} onChange={e => setNewName(e.target.value)} style={{ padding: 10, flex: 1 }} />
          <input placeholder="Price" type="number" value={newPrice} onChange={e => setNewPrice(e.target.value)} style={{ padding: 10, width: 100 }} />
          <input placeholder="Stock" type="number" value={newStock} onChange={e => setNewStock(e.target.value)} style={{ padding: 10, width: 100 }} />
          <button onClick={addProduct} style={{ padding: "10px 20px", background: "#ff5722", color: "white", border: "none", borderRadius: 8, cursor: "pointer" }}>+ Add Product</button>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <tbody>
            {products.map(p => (
              <tr key={p.id} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: 10 }}>{p.emoji} {p.name}</td><td style={{ textAlign: "center" }}>₹{p.price}</td>
                <td style={{ textAlign: "center", fontWeight: "bold", color: p.stock === 0 ? "red" : p.stock < 6 ? "orange" : "green" }}>{p.stock}</td>
                <td style={{ textAlign: "center" }}>
                  <button onClick={() => restock(p.id, 10)} style={{ padding: "5px 10px", background: "#28a745", color: "white", border: "none", borderRadius: 5, cursor: "pointer", marginRight: 5 }}>+10 Restock</button>
                  <button onClick={() => restock(p.id, -1)} style={{ padding: "5px 10px", cursor: "pointer" }}>-1</button>
                </td>
                <td><button onClick={() => deleteProduct(p.id)} style={{ background: "#ff4757", color: "white", border: "none", padding: "5px 10px", borderRadius: 5, cursor: "pointer" }}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>}
    </div>
  );
}