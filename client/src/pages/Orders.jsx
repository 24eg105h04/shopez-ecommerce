import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './Orders.css';

const STATUS_COLOR = {
  'order placed': 'badge-info',
  'confirmed': 'badge-success',
  'in-transit': 'badge-warning',
  'delivered': 'badge-success',
  'cancelled': 'badge-danger',
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  const fetchOrders = () => {
    axios.get('/api/orders').then(r => setOrders(r.data)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { fetchOrders(); }, []);

  const cancel = async (orderId) => {
    if (!window.confirm('Cancel this order?')) return;
    try {
      await axios.put(`/api/orders/cancel/${orderId}`);
      fetchOrders();
    } catch (e) {
      alert(e.response?.data?.message || 'Cannot cancel');
    }
  };

  if (loading) return <div className="spinner" style={{ marginTop: 60 }} />;

  return (
    <div className="orders-page">
      <div className="container">
        <div className="orders-layout">
          <aside className="profile-card card">
            <div className="profile-avatar">{user?.username?.[0]?.toUpperCase()}</div>
            <h3>{user?.username}</h3>
            <p className="profile-email">{user?.email}</p>
            <div className="profile-stat">
              <span>Total Orders</span>
              <strong>{orders.length}</strong>
            </div>
            <button className="btn btn-outline btn-sm" style={{ width: '100%', justifyContent: 'center', marginTop: 8 }} onClick={() => navigate('/products')}>
              Continue Shopping
            </button>
          </aside>

          <main className="orders-list">
            <h2 className="page-title">My Orders</h2>
            {orders.length === 0 ? (
              <div className="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/></svg>
                <h3>No orders yet</h3>
                <p>Start shopping to see your orders here</p>
                <button className="btn btn-primary" style={{ margin: '16px auto 0' }} onClick={() => navigate('/products')}>Shop Now</button>
              </div>
            ) : (
              orders.map(order => (
                <div key={order._id} className="order-card card">
                  <div className="order-header">
                    <div>
                      <span className="order-id">Order #{order._id.slice(-8).toUpperCase()}</span>
                      <span className="order-date">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    </div>
                    <span className={`badge ${STATUS_COLOR[order.status] || 'badge-info'}`}>{order.status}</span>
                  </div>

                  <div className="order-items">
                    {order.items.map((item, i) => (
                      <div key={i} className="oi-row">
                        <div className="oi-img">
                          <img src={item.product?.imageUrl} alt={item.product?.name} onError={e => { e.target.src='https://placehold.co/60x60?text=?'; }} />
                        </div>
                        <div className="oi-info">
                          <strong>{item.product?.name}</strong>
                          <span>Size: {item.size} &bull; Qty: {item.quantity} &bull; ₹{item.price?.toLocaleString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="order-footer">
                    <div className="order-meta">
                      <span>📍 {order.address}, {order.pincode}</span>
                      <span>💳 {order.paymentMethod}</span>
                      <span className="order-total">Total: ₹{order.totalAmount?.toLocaleString()}</span>
                    </div>
                    {!['delivered', 'cancelled'].includes(order.status) && (
                      <button className="btn btn-danger btn-sm" onClick={() => cancel(order._id)}>Cancel Order</button>
                    )}
                  </div>
                </div>
              ))
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
