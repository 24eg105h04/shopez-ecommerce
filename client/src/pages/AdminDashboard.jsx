import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './AdminDashboard.css';

const TABS = ['Overview', 'Products', 'Orders', 'Users'];

export default function AdminDashboard() {
  const [tab, setTab] = useState('Overview');
  const [stats, setStats] = useState({ users: 0, products: 0, orders: 0 });
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', description: '', price: '', originalPrice: '', category: 'mobiles', gender: 'unisex', imageUrl: '', sizes: '' });
  const [formMsg, setFormMsg] = useState('');
  const [seeding, setSeeding] = useState(false);
  const navigate = useNavigate();

  const load = async () => {
    setLoading(true);
    try {
      const [s, p, o, u] = await Promise.all([
        axios.get('/api/admin/stats'),
        axios.get('/api/admin/products' in axios ? '/api/admin/products' : '/api/products'),
        axios.get('/api/admin/orders'),
        axios.get('/api/admin/users'),
      ]);
      setStats(s.data);
      setProducts(p.data);
      setOrders(o.data);
      setUsers(u.data);
    } catch {}
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const addProduct = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form, price: Number(form.price), originalPrice: Number(form.originalPrice), sizes: form.sizes ? form.sizes.split(',').map(s => s.trim()) : [] };
      await axios.post('/api/admin/products', payload);
      setFormMsg('Product added!');
      setForm({ name: '', description: '', price: '', originalPrice: '', category: 'mobiles', gender: 'unisex', imageUrl: '', sizes: '' });
      load();
      setTimeout(() => setFormMsg(''), 2000);
    } catch (err) {
      setFormMsg(err.response?.data?.message || 'Error');
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    await axios.delete(`/api/admin/products/${id}`);
    load();
  };

  const updateOrderStatus = async (id, status) => {
    await axios.put(`/api/admin/orders/${id}/status`, { status });
    load();
  };

  const seedProducts = async () => {
    setSeeding(true);
    try {
      const r = await axios.post('/api/admin/seed');
      alert(r.data.message);
      load();
    } catch (e) { alert('Seed failed'); }
    setSeeding(false);
  };

  const STATUS_COLOR = { 'order placed': '#e0f2fe', 'confirmed': '#dcfce7', 'in-transit': '#ffedd5', 'delivered': '#dcfce7', 'cancelled': '#fee2e2' };
  const STATUS_TEXT = { 'order placed': '#0369a1', 'confirmed': '#15803d', 'in-transit': '#c2410c', 'delivered': '#15803d', 'cancelled': '#b91c1c' };

  return (
    <div className="admin-page">
      <div className="admin-sidebar">
        <div className="admin-brand">🛍️ ShopEZ<small>Admin</small></div>
        <nav className="admin-nav">
          {TABS.map(t => (
            <button key={t} className={`admin-nav-btn ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
              {t === 'Overview' && '📊'}
              {t === 'Products' && '📦'}
              {t === 'Orders' && '🧾'}
              {t === 'Users' && '👥'}
              {t}
            </button>
          ))}
        </nav>
        <button className="admin-nav-btn" onClick={() => navigate('/')} style={{ marginTop: 'auto' }}>
          🏠 Back to Store
        </button>
      </div>

      <div className="admin-main">
        <div className="admin-topbar">
          <h1>{tab}</h1>
          {tab === 'Products' && (
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-outline btn-sm" onClick={seedProducts} disabled={seeding}>
                {seeding ? 'Seeding...' : '🌱 Seed Sample Products'}
              </button>
              <button className="btn btn-primary btn-sm" onClick={() => setShowForm(!showForm)}>
                + Add Product
              </button>
            </div>
          )}
        </div>

        {loading && <div className="spinner" />}

        {!loading && tab === 'Overview' && (
          <div className="overview-content">
            <div className="stat-cards">
              {[
                { label: 'Total Users', value: stats.users, icon: '👥', color: '#eef2ff' },
                { label: 'All Products', value: stats.products, icon: '📦', color: '#f0fdf4' },
                { label: 'All Orders', value: stats.orders, icon: '🧾', color: '#fff7ed' },
                { label: 'Revenue (est)', value: `₹${(orders.reduce((s, o) => s + (o.totalAmount || 0), 0)).toLocaleString()}`, icon: '💰', color: '#fdf4ff' },
              ].map((s, i) => (
                <div key={i} className="stat-card" style={{ background: s.color }}>
                  <div className="stat-icon">{s.icon}</div>
                  <div className="stat-val">{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="recent-orders-table">
              <h3>Recent Orders</h3>
              <table className="admin-table">
                <thead><tr><th>Order ID</th><th>Customer</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead>
                <tbody>
                  {orders.slice(0, 8).map(o => (
                    <tr key={o._id}>
                      <td><code>#{o._id.slice(-8).toUpperCase()}</code></td>
                      <td>{o.user?.username || '—'}</td>
                      <td>₹{o.totalAmount?.toLocaleString()}</td>
                      <td><span className="status-pill" style={{ background: STATUS_COLOR[o.status], color: STATUS_TEXT[o.status] }}>{o.status}</span></td>
                      <td>{new Date(o.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {!loading && tab === 'Products' && (
          <div>
            {showForm && (
              <div className="admin-form-card">
                <h3>Add New Product</h3>
                <form onSubmit={addProduct} className="admin-form">
                  <div className="form-row">
                    <div className="form-group"><label>Product Name</label><input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required /></div>
                    <div className="form-group"><label>Category</label>
                      <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                        {['mobiles', 'electronics', 'fashion', 'groceries', 'sports-equipment'].map(c => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="form-group"><label>Description</label><textarea rows={2} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} required /></div>
                  <div className="form-row">
                    <div className="form-group"><label>Selling Price (₹)</label><input type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required /></div>
                    <div className="form-group"><label>Original MRP (₹)</label><input type="number" value={form.originalPrice} onChange={e => setForm({ ...form, originalPrice: e.target.value })} required /></div>
                    <div className="form-group"><label>Gender</label>
                      <select value={form.gender} onChange={e => setForm({ ...form, gender: e.target.value })}>
                        <option value="unisex">Unisex</option><option value="men">Men</option><option value="women">Women</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group"><label>Image URL</label><input value={form.imageUrl} onChange={e => setForm({ ...form, imageUrl: e.target.value })} /></div>
                    <div className="form-group"><label>Sizes (comma-separated, e.g. S,M,L)</label><input value={form.sizes} onChange={e => setForm({ ...form, sizes: e.target.value })} placeholder="Leave blank if N/A" /></div>
                  </div>
                  {formMsg && <div className={formMsg.includes('Error') ? 'error-msg' : 'success-msg'}>{formMsg}</div>}
                  <div style={{ display: 'flex', gap: 10 }}>
                    <button type="submit" className="btn btn-primary">Add Product</button>
                    <button type="button" className="btn btn-outline" onClick={() => setShowForm(false)}>Cancel</button>
                  </div>
                </form>
              </div>
            )}
            <table className="admin-table">
              <thead><tr><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>MRP</th><th>Actions</th></tr></thead>
              <tbody>
                {products.map(p => (
                  <tr key={p._id}>
                    <td><img src={p.imageUrl} alt={p.name} style={{ width: 50, height: 50, borderRadius: 8, objectFit: 'cover', background: '#f1f5f9' }} onError={e => { e.target.src='https://placehold.co/50x50?text=?'; }} /></td>
                    <td><strong>{p.name}</strong></td>
                    <td><span className="badge badge-info">{p.category}</span></td>
                    <td>₹{p.price?.toLocaleString()}</td>
                    <td><s>₹{p.originalPrice?.toLocaleString()}</s></td>
                    <td><button className="btn btn-danger btn-sm" onClick={() => deleteProduct(p._id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!loading && tab === 'Orders' && (
          <table className="admin-table">
            <thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Amount</th><th>Status</th><th>Update</th></tr></thead>
            <tbody>
              {orders.map(o => (
                <tr key={o._id}>
                  <td><code>#{o._id.slice(-8).toUpperCase()}</code></td>
                  <td>{o.user?.username}<br /><small style={{ color: '#94a3b8' }}>{o.user?.email}</small></td>
                  <td>{o.items?.length} item(s)</td>
                  <td>₹{o.totalAmount?.toLocaleString()}</td>
                  <td><span className="status-pill" style={{ background: STATUS_COLOR[o.status], color: STATUS_TEXT[o.status] }}>{o.status}</span></td>
                  <td>
                    <select
                      value={o.status}
                      onChange={e => updateOrderStatus(o._id, e.target.value)}
                      style={{ padding: '4px 8px', fontSize: 12, borderRadius: 6, border: '1px solid #e2e8f0' }}
                    >
                      {['order placed', 'confirmed', 'in-transit', 'delivered', 'cancelled'].map(s => <option key={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {!loading && tab === 'Users' && (
          <table className="admin-table">
            <thead><tr><th>#</th><th>Username</th><th>Email</th><th>Role</th><th>Joined</th></tr></thead>
            <tbody>
              {users.map((u, i) => (
                <tr key={u._id}>
                  <td>{i + 1}</td>
                  <td><strong>{u.username}</strong></td>
                  <td>{u.email}</td>
                  <td><span className={`badge ${u.role === 'admin' ? 'badge-warning' : 'badge-info'}`}>{u.role}</span></td>
                  <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
