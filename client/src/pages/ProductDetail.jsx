import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import allProducts from '../data/products';
import './ProductDetail.css';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const product = allProducts.find(p => p._id === id);

  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || 'M');
  const [qty, setQty] = useState(1);
  const [msg, setMsg] = useState('');
  const [adding, setAdding] = useState(false);

  if (!product) {
    return (
      <div className="container" style={{ padding: '60px 20px', textAlign: 'center' }}>
        <h3>Product not found</h3>
        <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => navigate('/products')}>
          Back to Products
        </button>
      </div>
    );
  }

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const addToCart = async () => {
    if (!user) return navigate('/login');
    setAdding(true);
    try {
      await axios.post('/api/cart/add', { productId: product._id, quantity: qty, size: selectedSize });
      setMsg('✅ Added to cart!');
      setTimeout(() => setMsg(''), 2500);
    } catch {
      setMsg('⚠️ Could not add to cart. Make sure the server is running.');
      setTimeout(() => setMsg(''), 4000);
    }
    setAdding(false);
  };

  return (
    <div className="product-detail-page">
      <div className="container">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
          Back
        </button>

        <div className="detail-layout">
          <div className="detail-images">
            <div className="main-img">
              <img
                src={product.imageUrl}
                alt={product.name}
                onError={e => { e.target.src = `https://placehold.co/500x500/f8fafc/94a3b8?text=${encodeURIComponent(product.name)}`; }}
              />
              {discount > 0 && <span className="detail-badge">{discount}% OFF</span>}
            </div>
          </div>

          <div className="detail-info">
            <span className="detail-category">{product.category}</span>
            <h1 className="detail-name">{product.name}</h1>

            <div className="detail-rating">
              <span className="stars">{'★'.repeat(Math.floor(product.rating))}</span>
              <span className="rating-val">{product.rating}</span>
              <span className="rating-count">({product.reviews?.length || 0} reviews)</span>
            </div>

            <div className="detail-price">
              <span className="dp-current">₹{product.price.toLocaleString()}</span>
              {product.originalPrice > product.price && (
                <>
                  <span className="dp-original">₹{product.originalPrice.toLocaleString()}</span>
                  <span className="dp-save">Save ₹{(product.originalPrice - product.price).toLocaleString()}</span>
                </>
              )}
            </div>

            <p className="detail-desc">{product.description}</p>

            {product.sizes && product.sizes.length > 0 && (
              <div className="size-section">
                <label>Size:</label>
                <div className="size-options">
                  {product.sizes.map(s => (
                    <button
                      key={s}
                      className={`size-btn ${selectedSize === s ? 'active' : ''}`}
                      onClick={() => setSelectedSize(s)}
                    >{s}</button>
                  ))}
                </div>
              </div>
            )}

            <div className="qty-section">
              <label>Quantity:</label>
              <div className="qty-control">
                <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                <span>{qty}</span>
                <button onClick={() => setQty(q => q + 1)}>+</button>
              </div>
            </div>

            {msg && <div className={msg.includes('⚠️') ? 'error-msg' : 'success-msg'}>{msg}</div>}

            <div className="detail-actions">
              <button className="btn btn-primary" onClick={addToCart} disabled={adding} style={{ flex: 1 }}>
                {adding ? 'Adding...' : '🛒 Add to Cart'}
              </button>
              <button className="btn btn-outline" onClick={() => navigate('/cart')}>
                View Cart
              </button>
            </div>

            <div className="detail-perks">
              <div className="perk"><span>🚚</span> Free delivery on orders above ₹499</div>
              <div className="perk"><span>↩️</span> 7-day easy return policy</div>
              <div className="perk"><span>✅</span> {product.stock > 0 ? `In Stock (${product.stock} units)` : 'Out of Stock'}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
