import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Cart.css';

export default function Cart() {
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [form, setForm] = useState({ address: '', pincode: '', paymentMethod: 'cod' });
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  const fetchCart = () => {
    axios.get('/api/cart').then(r => setCart(r.data)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { fetchCart(); }, []);

  const remove = async (productId) => {
    const r = await axios.delete(`/api/cart/remove/${productId}`);
    setCart(r.data);
  };

  const totals = cart.items.reduce((acc, item) => {
    const mrp = (item.product?.originalPrice || 0) * item.quantity;
    const price = (item.product?.price || 0) * item.quantity;
    acc.mrp += mrp;
    acc.final += price;
    acc.discount += (mrp - price);
    return acc;
  }, { mrp: 0, final: 0, discount: 0 });

  const placeOrder = async (e) => {
    e.preventDefault();
    if (!form.address || !form.pincode) return setMsg('Please fill all fields');
    setPlacing(true);
    try {
      await axios.post('/api/orders/place', form);
      setMsg('');
      navigate('/orders');
    } catch (e) {
      setMsg(e.response?.data?.message || 'Error placing order');
    }
    setPlacing(false);
  };

  if (loading) return <div className="spinner" style={{ marginTop: 60 }} />;

  if (cart.items.length === 0) return (
    <div className="container">
      <div className="empty-state" style={{ marginTop: 60 }}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/></svg>
        <h3>Your cart is empty</h3>
        <p>Add some products to continue shopping</p>
        <button className="btn btn-primary" style={{ margin: '16px auto 0' }} onClick={() => navigate('/products')}>
          Browse Products
        </button>
      </div>
    </div>
  );

  return (
    <div className="cart-page">
      <div className="container">
        <h2 className="page-title">Shopping Cart <span className="cart-count">({cart.items.length} items)</span></h2>
        <div className="cart-layout">
          <div className="cart-items">
            {cart.items.map((item) => (
              <div key={item._id} className="cart-item card">
                <div className="ci-img">
                  <img src={item.product?.imageUrl} alt={item.product?.name} onError={e => { e.target.src='https://placehold.co/100x100?text=?'; }} />
                </div>
                <div className="ci-info">
                  <h3>{item.product?.name}</h3>
                  <p className="ci-desc">{item.product?.description?.substring(0, 80)}...</p>
                  <div className="ci-meta">
                    <span>Size: <strong>{item.size}</strong></span>
                    <span>Qty: <strong>{item.quantity}</strong></span>
                  </div>
                </div>
                <div className="ci-price">
                  <span className="ci-current">₹{item.product?.price?.toLocaleString()}</span>
                  {item.product?.originalPrice > item.product?.price && (
                    <span className="ci-original">₹{item.product?.originalPrice?.toLocaleString()}</span>
                  )}
                  <button className="ci-remove" onClick={() => remove(item.product?._id)}>Remove</button>
                </div>
              </div>
            ))}
          </div>

          <div className="price-summary card">
            <h3>Price Details</h3>
            <div className="ps-row"><span>Total MRP</span><span>₹{totals.mrp.toLocaleString()}</span></div>
            <div className="ps-row discount"><span>Discount on MRP</span><span>− ₹{totals.discount.toLocaleString()}</span></div>
            <div className="ps-row"><span>Delivery Charges</span><span className="free">FREE</span></div>
            <div className="ps-divider" />
            <div className="ps-row total"><span>Final Price</span><span>₹{totals.final.toLocaleString()}</span></div>
            {totals.discount > 0 && <p className="ps-save">You save ₹{totals.discount.toLocaleString()} on this order!</p>}
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 16 }} onClick={() => setShowCheckout(true)}>
              Place Order
            </button>
          </div>
        </div>

        {showCheckout && (
          <div className="modal-overlay" onClick={() => setShowCheckout(false)}>
            <div className="modal-box" onClick={e => e.stopPropagation()}>
              <h3>Delivery & Payment</h3>
              <form onSubmit={placeOrder} className="checkout-form">
                <div className="form-group">
                  <label>Delivery Address</label>
                  <input placeholder="Full address" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label>Pincode</label>
                  <input placeholder="6-digit pincode" value={form.pincode} onChange={e => setForm({ ...form, pincode: e.target.value })} maxLength={6} required />
                </div>
                <div className="form-group">
                  <label>Payment Method</label>
                  <select value={form.paymentMethod} onChange={e => setForm({ ...form, paymentMethod: e.target.value })}>
                    <option value="cod">Cash on Delivery</option>
                    <option value="upi">UPI</option>
                    <option value="netbanking">Net Banking</option>
                    <option value="card">Credit/Debit Card</option>
                  </select>
                </div>
                {msg && <div className="error-msg">{msg}</div>}
                <div style={{ display: 'flex', gap: 10 }}>
                  <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={() => setShowCheckout(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary" style={{ flex: 1 }} disabled={placing}>
                    {placing ? 'Placing...' : `Confirm ₹${totals.final.toLocaleString()}`}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
