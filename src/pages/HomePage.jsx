import React, { useState } from 'react';
import {
  OFFERINGS,
  BANNERS,
  LAB_CONCERNS,
  CATEGORIES,
  PRODUCTS
} from '../data/pharmacyData';
import ProductCard from '../components/ProductCard';
import Hero3DVisual from '../components/Hero3DVisual';
import MapLocatorWidget from '../components/MapLocatorWidget';

export default function HomePage({
  hub,
  cart,
  activeLocation,
  savedAddresses,
  onNavigate,
  onAddToCart,
  onUpdateQty,
  onHeroSearch,
  onLocationResolved
}) {
  const [heroSearch, setHeroSearch] = useState('');
  const loc = activeLocation || {
    query: `${hub.area}, ${hub.city} ${hub.pincode}`,
    label: `${hub.city} · ${hub.pincode}`
  };

  const trendingIds = ['med-dolo-650', 'med-augmentin-625', 'med-telma-40', 'med-mixtard-penfill'];
  const dealsIds = ['sup-shelcal-500', 'sup-neurobion-forte', 'care-fixderma-spf50', 'dev-omron-bp'];

  const trending = trendingIds.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
  const deals = dealsIds.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);

  return (
    <>
      <section className="pe-hero-section page-enter">
        <div className="container">
          <h1 className="pe-hero-heading">What are you looking for?</h1>
          <div className="pe-hero-stage">
            <button
              type="button"
              className="pe-hero-side-visual is-left"
              aria-label="Express Pharmacy Delivery Partner"
              onClick={() => onNavigate('/delivery')}
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/5637/5637272.png"
                alt="Medicine delivery partner holding package"
              />
            </button>

            <div className="pe-hero-search-card">
              <form
                className="pe-hero-search-box"
                id="heroSearchForm"
                onSubmit={(e) => {
                  e.preventDefault();
                  onHeroSearch(heroSearch.trim());
                }}
              >
                <svg
                  className="ui-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                <label htmlFor="heroSearchInput" className="sr-only">
                  Search for medicines, healthcare products and lab tests
                </label>
                <input
                  type="search"
                  id="heroSearchInput"
                  placeholder="Search for Medicine, Healthcare Products & Lab Tests..."
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                />
                <button
                  type="submit"
                  className="btn btn-primary btn-sm"
                  style={{ borderRadius: '9999px', padding: '0.65rem 1.25rem' }}
                >
                  Search
                </button>
              </form>

              <div className="pe-order-via-row">You can also order via</div>

              <div className="pe-hero-cta-pair">
                <button
                  type="button"
                  className="pe-hero-action-tile"
                  onClick={() => onNavigate('/upload-rx')}
                >
                  <img
                    src="https://assets.pharmeasy.in/web-assets/images/icon_upload_prescription.webp?dim=192x192&q=95"
                    alt=""
                  />
                  <span>Order with Prescription</span>
                </button>
                <button
                  type="button"
                  className="pe-hero-action-tile"
                  onClick={() => onNavigate('/delivery')}
                >
                  <img
                    src="https://assets.pharmeasy.in/web-assets/images/icon_pincodes.webp?dim=256x256&q=95"
                    alt=""
                  />
                  <span>Express Delivery · {loc.label || `${hub.city} (${hub.pincode})`}</span>
                </button>
              </div>
            </div>

            <Hero3DVisual onNavigate={onNavigate} />
          </div>
        </div>
      </section>

      <section className="section scroll-reveal">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Discover our offerings</h2>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => onNavigate('/category/all')}
            >
              All Products →
            </button>
          </div>
          <div className="offerings-grid">
            {OFFERINGS.map((o) => (
              <button
                key={o.title}
                type="button"
                className="offering-tile"
                onClick={() => onNavigate(o.route)}
              >
                <span className="badge badge-offer">{o.badge}</span>
                <img src={o.image} alt={o.title} loading="lazy" />
                <span className="offering-tile-title">{o.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section scroll-reveal" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="banners-marquee-wrap" aria-label="Featured pharmacy banners">
            <div className="banners-marquee-track">
              {[...BANNERS, ...BANNERS].map((b, idx) => (
                <button
                  key={`${b.alt}-${idx}`}
                  type="button"
                  className="promo-banner-card"
                  aria-label={b.alt}
                  onClick={() => onNavigate(b.route)}
                >
                  <img src={b.image} alt={b.alt} loading="eager" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pe-wave-band scroll-reveal">
        <div className="container" style={{ display: 'grid', gap: '1.5rem' }}>
          <div className="delivery-panel is-map-panel">
            <MapLocatorWidget
              idPrefix="homeMap"
              initialQuery={loc.query || `${hub.area}, ${hub.city} ${hub.pincode}`}
              initialHub={hub}
              savedAddresses={savedAddresses}
              submitLabel="Locate & 3D Route"
              onLocationResolved={(resolved) =>
                onLocationResolved(
                  resolved,
                  `3D Route ready: ${resolved.roadKm} km from ${resolved.hub.city} Medical`
                )
              }
              headerContent={
                <div>
                  <h2 className="section-title" style={{ marginBottom: '0.25rem' }}>
                    3D Delivery Route &amp; Google Map Locator
                  </h2>
                  <p className="section-subtitle" style={{ marginBottom: '0.2rem' }}>
                    Enter your home address or 6-digit pincode to see distance from {hub.city} Medical &amp; live 3D delivery animation.
                  </p>
                </div>
              }
            />

            <div className="delivery-modes-grid" style={{ paddingTop: '0.5rem', borderTop: '1px solid var(--color-border)' }}>
              <div className="delivery-mode-card">
                <span className="badge badge-otc" style={{ marginBottom: '0.3rem' }}>2–4 Hours</span>
                <strong style={{ display: 'block', fontSize: '0.88rem' }}>Express Delivery</strong>
                <span style={{ fontSize: '0.76rem', color: 'var(--color-text-secondary)' }}>Major UP cities</span>
              </div>
              <div className="delivery-mode-card">
                <span className="badge badge-cold" style={{ marginBottom: '0.3rem' }}>2°C–8°C Safe</span>
                <strong style={{ display: 'block', fontSize: '0.88rem' }}>Cold-Chain Care</strong>
                <span style={{ fontSize: '0.76rem', color: 'var(--color-text-secondary)' }}>Insulated insulin packs</span>
              </div>
              <div className="delivery-mode-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                <div>
                  <strong style={{ display: 'block', fontSize: '0.86rem' }}>Have an order?</strong>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>View hub dispatch &amp; status</span>
                </div>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('/delivery')}>
                  Track Order
                </button>
              </div>
            </div>
          </div>

          <div className="trust-grid">
            <div className="trust-item">
              <img src="https://assets.pharmeasy.in/web-assets/images/icon_genuine_medicines.webp?dim=256x256&q=95" alt="" />
              <div><strong>100% Genuine</strong><span>Verified pharmacy stock</span></div>
            </div>
            <div className="trust-item">
              <img src="https://assets.pharmeasy.in/web-assets/images/icon_quality_checks.webp?dim=256x256&q=95" alt="" />
              <div><strong>Pharmacist Checked</strong><span>UPPC Reg. {hub.uppcRegNo}</span></div>
            </div>
            <div className="trust-item">
              <img src="https://assets.pharmeasy.in/web-assets/images/icon_nabl_labs.webp?dim=256x256&q=95" alt="" />
              <div><strong>NABL Labs</strong><span>Home blood collection</span></div>
            </div>
            <div className="trust-item">
              <img src="https://assets.pharmeasy.in/web-assets/images/icon_pincodes.webp?dim=256x256&q=95" alt="" />
              <div><strong>All UP Pincodes</strong><span>Doorstep delivery</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section scroll-reveal">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Lab Tests by Health Concern</h2>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('/lab-tests')}>
              View All Tests →
            </button>
          </div>
          <div className="lab-concern-grid">
            {LAB_CONCERNS.map((l) => (
              <button
                key={l.title}
                type="button"
                className="lab-concern-card"
                onClick={() => onNavigate('/lab-tests')}
              >
                <img src={l.image} alt={l.title} loading="lazy" />
                <span>{l.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section scroll-reveal" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Shop by Category</h2>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('/category/all')}>
              Explore Store →
            </button>
          </div>
          <div className="category-grid">
            {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
              <button
                key={c.id}
                type="button"
                className="category-card"
                onClick={() => onNavigate(`/category/${c.id}`)}
              >
                <img src={c.image} alt={c.label} loading="lazy" />
                <span className="category-card-title">{c.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section scroll-reveal" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Trending Near You</h2>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => onNavigate('/medicines')}>
              Order Medicines →
            </button>
          </div>
          <div className="product-grid-4">
            {trending.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                cart={cart}
                onNavigate={onNavigate}
                onAddToCart={onAddToCart}
                onUpdateQty={onUpdateQty}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section scroll-reveal" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Deals of the Day</h2>
            <button type="button" className="btn btn-gold btn-sm" onClick={() => onNavigate('/offers')}>
              View Offers &amp; Coupons →
            </button>
          </div>
          <div className="product-grid-4">
            {deals.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                cart={cart}
                onNavigate={onNavigate}
                onAddToCart={onAddToCart}
                onUpdateQty={onUpdateQty}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
