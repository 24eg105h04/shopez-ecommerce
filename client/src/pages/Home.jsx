import { useNavigate } from 'react-router-dom';
import allProducts from '../data/products';
import './Home.css';

const categories = [
  { label: 'Fashion', value: 'fashion', img: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=300&q=80' },
  { label: 'Electronics', value: 'electronics', img: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300&q=80' },
  { label: 'Mobiles', value: 'mobiles', img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&q=80' },
  { label: 'Groceries', value: 'groceries', img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=300&q=80' },
  { label: 'Sports Equipments', value: 'sports-equipment', img: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=300&q=80' },
];

const featured = allProducts.slice(0, 6);

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <div className="container">

        {/* Hero Banner */}
        <div className="hero-banner" onClick={() => navigate('/products')}>
          <div className="hero-left">
            <div className="hero-tag">🔥 Limited Time Offer</div>
            <h1>SUPER<br /><span>SALE</span></h1>
            <p>UP TO <strong>60% OFF</strong> on top brands</p>
            <button className="hero-shop-btn">SHOP NOW</button>
          </div>
          <div className="hero-right">
            <img
              src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80"
              alt="Super Sale"
              onError={e => { e.target.style.display='none'; }}
            />
          </div>
        </div>

        {/* Categories */}
        <section className="section">
          <div className="category-grid">
            {categories.map(cat => (
              <div
                key={cat.value}
                className="category-card"
                onClick={() => navigate(`/products?category=${cat.value}`)}
              >
                <div className="cat-img-wrap">
                  <img
                    src={cat.img}
                    alt={cat.label}
                    onError={e => { e.target.style.display='none'; }}
                  />
                </div>
                <span className="cat-label">{cat.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section className="section">
          <div className="section-header">
            <h2 className="section-title">Featured Products</h2>
            <button className="view-all-btn" onClick={() => navigate('/products')}>View All →</button>
          </div>
          <div className="featured-grid">
            {featured.map(p => {
              const disc = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
              return (
                <div key={p._id} className="feat-card" onClick={() => navigate(`/products/${p._id}`)}>
                  <div className="feat-img-wrap">
                    <img
                      src={p.imageUrl}
                      alt={p.name}
                      onError={e => { e.target.src = `https://placehold.co/300x300/f8fafc/94a3b8?text=${encodeURIComponent(p.name)}`; }}
                    />
                    {disc > 0 && <span className="feat-disc">{disc}% off</span>}
                  </div>
                  <div className="feat-info">
                    <h4>{p.name}</h4>
                    <p className="feat-desc">{p.description.substring(0, 55)}...</p>
                    <div className="feat-price">
                      <span className="feat-current">₹{p.price.toLocaleString()}</span>
                      <span className="feat-original">₹{p.originalPrice.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Why ShopEZ */}
        <section className="why-section">
          {[
            { icon: '🚚', title: 'Free Delivery', desc: 'On orders above ₹499' },
            { icon: '🔒', title: 'Secure Payments', desc: '100% encrypted & safe' },
            { icon: '↩️', title: 'Easy Returns', desc: '7-day return policy' },
            { icon: '🎧', title: '24/7 Support', desc: 'Always here to help' },
          ].map((f, i) => (
            <div key={i} className="why-card">
              <div className="why-icon">{f.icon}</div>
              <div>
                <h4>{f.title}</h4>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </section>

      </div>
    </div>
  );
}
