import { useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import allProducts from '../data/products';
import './Products.css';

const CATEGORIES = ['mobiles', 'electronics', 'fashion', 'groceries', 'sports-equipment'];
const GENDERS = ['men', 'women', 'unisex'];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const category = searchParams.get('category') || '';
  const gender = searchParams.get('gender') || '';
  const sort = searchParams.get('sort') || '';
  const search = searchParams.get('search') || '';

  const products = useMemo(() => {
    let list = [...allProducts];
    if (category) list = list.filter(p => p.category === category);
    if (gender) list = list.filter(p => p.gender === gender);
    if (search) list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()));
    if (sort === 'price_asc') list.sort((a, b) => a.price - b.price);
    else if (sort === 'price_desc') list.sort((a, b) => b.price - a.price);
    else if (sort === 'discount') list.sort((a, b) => (b.originalPrice - b.price) / b.originalPrice - (a.originalPrice - a.price) / a.originalPrice);
    return list;
  }, [category, gender, sort, search]);

  const setFilter = (key, val) => {
    const p = new URLSearchParams(searchParams);
    if (val) p.set(key, val); else p.delete(key);
    setSearchParams(p);
  };

  const discount = (p) => Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);

  return (
    <div className="products-page">
      <div className="container">
        <div className="products-layout">
          <aside className="filters-panel">
            <h3>Filters</h3>
            <div className="filter-section">
              <h4>Sort By</h4>
              {[
                { val: '', label: 'Popular' },
                { val: 'price_asc', label: 'Price (low to high)' },
                { val: 'price_desc', label: 'Price (high to low)' },
                { val: 'discount', label: 'Discount' },
              ].map(s => (
                <label key={s.val} className="radio-label">
                  <input type="radio" name="sort" checked={sort === s.val} onChange={() => setFilter('sort', s.val)} />
                  {s.label}
                </label>
              ))}
            </div>

            <div className="filter-section">
              <h4>Categories</h4>
              {CATEGORIES.map(c => (
                <label key={c} className="checkbox-label">
                  <input type="checkbox" checked={category === c} onChange={() => setFilter('category', category === c ? '' : c)} />
                  {c.charAt(0).toUpperCase() + c.slice(1).replace('-', ' ')}
                </label>
              ))}
            </div>

            <div className="filter-section">
              <h4>Gender</h4>
              {GENDERS.map(g => (
                <label key={g} className="checkbox-label">
                  <input type="checkbox" checked={gender === g} onChange={() => setFilter('gender', gender === g ? '' : g)} />
                  {g.charAt(0).toUpperCase() + g.slice(1)}
                </label>
              ))}
            </div>

            {(category || gender || sort) && (
              <button className="btn btn-outline btn-sm clear-btn" onClick={() => setSearchParams({})}>
                Clear Filters
              </button>
            )}
          </aside>

          <main className="products-main">
            <div className="products-header">
              <h2 className="page-title" style={{ marginBottom: 0 }}>
                {search ? `Results for "${search}"` : category ? category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' ') : 'All Products'}
              </h2>
              <span className="results-count">{products.length} products</span>
            </div>

            {products.length === 0 ? (
              <div className="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                <h3>No products found</h3>
                <p>Try adjusting your filters or search terms</p>
              </div>
            ) : (
              <div className="products-grid">
                {products.map(p => (
                  <div key={p._id} className="product-card" onClick={() => navigate(`/products/${p._id}`)}>
                    <div className="product-img-wrap">
                      <img
                        src={p.imageUrl}
                        alt={p.name}
                        onError={e => { e.target.src = `https://placehold.co/300x300/f8fafc/94a3b8?text=${encodeURIComponent(p.name)}`; }}
                      />
                      {p.originalPrice > p.price && (
                        <span className="discount-badge">{discount(p)}% off</span>
                      )}
                    </div>
                    <div className="product-info">
                      <h3 className="product-name">{p.name}</h3>
                      <p className="product-desc">{p.description.substring(0, 60)}...</p>
                      <div className="product-price">
                        <span className="price-current">₹{p.price.toLocaleString()}</span>
                        {p.originalPrice > p.price && (
                          <>
                            <span className="price-original">₹{p.originalPrice.toLocaleString()}</span>
                            <span className="price-off">({discount(p)}% off)</span>
                          </>
                        )}
                      </div>
                      <div className="product-rating">
                        {'★'.repeat(Math.floor(p.rating))}{'☆'.repeat(5 - Math.floor(p.rating))}
                        <span>{p.rating}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
