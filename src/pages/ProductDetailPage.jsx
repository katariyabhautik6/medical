import React, { useState, useEffect } from 'react';
import { PRODUCTS } from '../data/pharmacyData';
import { ScheduleBadge, formatInr } from '../utils/compliance.jsx';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage({
  prodId,
  hub,
  cart,
  wishlist,
  onNavigate,
  onAddToCart,
  onUpdateQty,
  onToggleWishlist,
  showToast
}) {
  const product = PRODUCTS.find((p) => p.id === prodId);
  const existing = product ? cart.find((c) => c.id === product.id) : null;
  const [qty, setQty] = useState(existing ? existing.qty : 1);

  useEffect(() => {
    setQty(existing ? existing.qty : 1);
  }, [prodId, existing?.qty]);

  if (!product) {
    return (
      <section className="section page-enter">
        <div className="container empty-state">
          <h2>Product Not Found</h2>
          <button type="button" className="btn btn-primary" onClick={() => onNavigate('/category/all')}>
            Browse Store
          </button>
        </div>
      </section>
    );
  }

  const discountPct =
    product.mrp > product.price
      ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
      : 0;
  const isRestricted = product.schedule === 'X';
  const isSaved = (wishlist || []).includes(product.id);
  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);
  const cartQtyTotal = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <>
      <div className="breadcrumb-bar">
        <div
          className="container"
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}
        >
          <div className="breadcrumb-trail">
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => onNavigate('/home')}>
              Home
            </button>
            <span>/</span>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => onNavigate(`/category/${product.category}`)}
            >
              Category
            </button>
            <span>/</span>
            <strong>{product.name}</strong>
          </div>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('/cart')}>
            View Cart ({cartQtyTotal})
          </button>
        </div>
      </div>

      <section className="section page-enter">
        <div className="container" style={{ display: 'grid', gap: '2rem' }}>
          <div className="page-card product-detail-grid">
            <div>
              <div className="product-detail-img-box">
                <img
                  src={product.image}
                  alt={product.name}
                  onError={(e) => {
                    if (product.fallbackImage && e.currentTarget.dataset.fbApplied !== '1') {
                      e.currentTarget.dataset.fbApplied = '1';
                      e.currentTarget.src = product.fallbackImage;
                    }
                  }}
                />
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '0.85rem' }}>
                <ScheduleBadge schedule={product.schedule} />
                {product.coldChain && (
                  <span className="badge badge-cold">Form 21 Cold-Chain (2°C–8°C)</span>
                )}
                {product.dpcoTracked && (
                  <span className="badge badge-dpco">DPCO / NLEM Ceiling Tracked</span>
                )}
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-primary)' }}>
                  {product.brand}
                </span>
                <div style={{ display: 'flex', gap: '0.4rem' }}>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => onToggleWishlist(product.id)}
                  >
                    {isSaved ? '♥ Saved' : '♡ Save'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => {
                      if (navigator.clipboard && navigator.clipboard.writeText) {
                        navigator.clipboard.writeText(window.location.href).catch(() => {});
                      }
                      showToast('Product link copied!');
                    }}
                  >
                    Share
                  </button>
                </div>
              </div>

              <h1 style={{ margin: '0.2rem 0 0.5rem', fontSize: '1.65rem' }}>{product.name}</h1>
              <p style={{ margin: '0 0 1rem', fontSize: '0.92rem', color: 'var(--color-text-secondary)' }}>
                {product.description}
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: '0.75rem',
                  marginBottom: '1rem',
                  background: 'var(--color-surface-alt)',
                  padding: '0.85rem 1rem',
                  borderRadius: '10px'
                }}
              >
                <strong style={{ fontSize: '1.65rem', color: 'var(--color-primary-dark)' }}>
                  {formatInr(product.price)}
                </strong>
                {product.mrp > product.price && (
                  <s style={{ color: 'var(--color-text-muted)' }}>{formatInr(product.mrp)}</s>
                )}
                {discountPct > 0 && <span className="discount-tag">{discountPct}% OFF</span>}
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginLeft: 'auto' }}>
                  Incl. of all taxes
                </span>
              </div>

              <div
                className={product.schedule === 'H1' || product.schedule === 'X' ? 'h1-inline-warning' : ''}
                style={
                  product.schedule === 'H1' || product.schedule === 'X'
                    ? undefined
                    : {
                        background: 'var(--color-primary-50)',
                        border: '1px solid #b2dad7',
                        borderRadius: '8px',
                        padding: '0.75rem',
                        fontSize: '0.82rem',
                        marginBottom: '1rem'
                      }
                }
              >
                <strong>Safety &amp; Regulatory Guidance:</strong> {product.safetyNote}
              </div>

              <table className="specs-table">
                <tbody>
                  <tr><th>Composition / Salt</th><td>{product.salt}</td></tr>
                  <tr><th>Pack Size</th><td>{product.packSize}</td></tr>
                  <tr><th>Country of Origin</th><td>{product.origin}</td></tr>
                  <tr><th>Batch &amp; Expiry</th><td>{product.batch}</td></tr>
                  <tr><th>Storage</th><td>{product.storage}</td></tr>
                  <tr><th>Delivery from UP Hub</th><td>{hub.city} ({hub.deliveryEta})</td></tr>
                </tbody>
              </table>

              {isRestricted ? (
                <button type="button" className="btn btn-outline btn-lg btn-block" disabled>
                  Not Available Online (Form 20F Duplicate Rx Only)
                </button>
              ) : (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', marginTop: '1rem' }}>
                  <div className="qty-stepper">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                    >
                      −
                    </button>
                    <span>{qty}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => setQty((q) => Math.min(20, q + 1))}
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary btn-lg"
                    style={{ flex: 1 }}
                    onClick={(e) => onAddToCart(product.id, qty, e.currentTarget)}
                  >
                    {existing ? 'Update Cart' : 'Add to Cart'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-gold btn-lg"
                    onClick={(e) => {
                      onAddToCart(product.id, qty, e.currentTarget);
                      onNavigate('/cart');
                    }}
                  >
                    Buy Now →
                  </button>
                </div>
              )}
            </div>
          </div>

          {related.length > 0 && (
            <div>
              <h2 className="section-title" style={{ marginBottom: '1rem' }}>
                Frequently Bought &amp; Similar Products
              </h2>
              <div className="product-grid-4">
                {related.map((r) => (
                  <ProductCard
                    key={r.id}
                    product={r}
                    cart={cart}
                    onNavigate={onNavigate}
                    onAddToCart={onAddToCart}
                    onUpdateQty={onUpdateQty}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
