import React, { useState } from 'react';
import { CATEGORIES, PRODUCTS } from '../data/pharmacyData';
import ProductCard from '../components/ProductCard';

export default function CategoryPage({
  catId,
  hub,
  filters,
  setFilters,
  onResetFilters,
  cart,
  onNavigate,
  onAddToCart,
  onUpdateQty
}) {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const catObj = CATEGORIES.find((c) => c.id === catId) || CATEGORIES[0];

  const filtered = PRODUCTS.filter((p) => {
    if (catObj.id !== 'all' && p.category !== catObj.id) return false;
    if (filters.schedules.length && !filters.schedules.includes(p.schedule)) return false;
    if (p.price > filters.maxPrice) return false;
    if (filters.coldChainOnly && !p.coldChain) return false;
    if (filters.dpcoOnly && !p.dpcoTracked) return false;
    if (filters.minDiscount) {
      const pct = p.mrp > p.price ? ((p.mrp - p.price) / p.mrp) * 100 : 0;
      if (pct < 15) return false;
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const hay = `${p.name} ${p.salt} ${p.brand} ${p.category}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }).sort((a, b) => {
    if (filters.sort === 'price-asc') return a.price - b.price;
    if (filters.sort === 'price-desc') return b.price - a.price;
    if (filters.sort === 'discount-desc') {
      const da = a.mrp > a.price ? (a.mrp - a.price) / a.mrp : 0;
      const db = b.mrp > b.price ? (b.mrp - b.price) / b.mrp : 0;
      return db - da;
    }
    return 0;
  });

  const scheduleOptions = [
    { id: 'OTC', label: 'OTC · No Rx' },
    { id: 'H', label: 'Sch. H · Rx' },
    { id: 'H1', label: 'Sch. H1 · Strict' },
    { id: 'X', label: 'Sch. X · In-Store' }
  ];

  const pricePresets = [
    { val: 200, label: 'Under ₹200' },
    { val: 500, label: 'Under ₹500' },
    { val: 1500, label: 'Under ₹1,500' },
    { val: 3000, label: 'All Prices' }
  ];

  const chips = [];
  if (filters.search) chips.push({ key: 'search', label: `Search: "${filters.search}"` });
  filters.schedules.forEach((s) => chips.push({ key: `schedule:${s}`, label: `Schedule ${s}` }));
  if (filters.maxPrice < 3000) chips.push({ key: 'maxPrice', label: `Under ₹${filters.maxPrice}` });
  if (filters.coldChainOnly) chips.push({ key: 'coldChainOnly', label: '2°C–8°C Cold-Chain' });
  if (filters.dpcoOnly) chips.push({ key: 'dpcoOnly', label: 'DPCO / NLEM' });
  if (filters.minDiscount) chips.push({ key: 'minDiscount', label: '15%+ Off' });

  function handleClearChip(key) {
    if (key === 'search') {
      setFilters((f) => ({ ...f, search: '' }));
    } else if (key.startsWith('schedule:')) {
      const s = key.split(':')[1];
      setFilters((f) => ({ ...f, schedules: f.schedules.filter((x) => x !== s) }));
    } else if (key === 'maxPrice') {
      setFilters((f) => ({ ...f, maxPrice: 3000 }));
    } else if (key === 'coldChainOnly') {
      setFilters((f) => ({ ...f, coldChainOnly: false }));
    } else if (key === 'dpcoOnly') {
      setFilters((f) => ({ ...f, dpcoOnly: false }));
    } else if (key === 'minDiscount') {
      setFilters((f) => ({ ...f, minDiscount: false }));
    }
  }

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
            <strong>{catObj.label}</strong>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              type="button"
              className="btn btn-outline btn-sm mobile-filter-toggle"
              onClick={() => setMobileFiltersOpen((v) => !v)}
            >
              Filters
            </button>
            <button type="button" className="btn btn-accent btn-sm" onClick={() => onNavigate('/upload-rx')}>
              Upload Rx
            </button>
          </div>
        </div>
      </div>

      <section className="section page-enter">
        <div className="container">
          <div className="section-header">
            <div>
              <h1 className="section-title">{catObj.label}</h1>
              <p className="section-subtitle">
                {filtered.length} verified products · Hub: {hub.city}
              </p>
            </div>
          </div>

          <div className="catalogue-layout">
            <aside
              className={`filter-panel${mobileFiltersOpen ? ' is-open-mobile' : ''}`}
              aria-label="Product filters"
            >
              <div className="filter-panel-head">
                <strong style={{ fontSize: '0.95rem' }}>Refine Results</strong>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  style={{ padding: '0.25rem 0.5rem' }}
                  onClick={() => onResetFilters(catObj.id)}
                >
                  Clear All
                </button>
              </div>

              <div className="filter-group">
                <h3 className="filter-group-title">Category</h3>
                <div className="filter-option-list">
                  {CATEGORIES.map((c) => {
                    const cnt =
                      c.id === 'all'
                        ? PRODUCTS.length
                        : PRODUCTS.filter((p) => p.category === c.id).length;
                    const active = c.id === catObj.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        className={`filter-option-btn${active ? ' is-active' : ''}`}
                        onClick={() => onNavigate(`/category/${c.id}`)}
                      >
                        <span>{active ? '✓ ' : ''}{c.label}</span>
                        <span className="filter-count-pill">{cnt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="filter-group">
                <h3 className="filter-group-title">Prescription &amp; Schedule</h3>
                <div className="filter-chip-grid">
                  {scheduleOptions.map((sch) => {
                    const active = filters.schedules.includes(sch.id);
                    return (
                      <button
                        key={sch.id}
                        type="button"
                        className={`filter-toggle-chip${active ? ' is-active' : ''}`}
                        onClick={() =>
                          setFilters((f) => ({
                            ...f,
                            schedules: f.schedules.includes(sch.id)
                              ? f.schedules.filter((s) => s !== sch.id)
                              : [...f.schedules, sch.id]
                          }))
                        }
                      >
                        {active ? '✓ ' : ''}{sch.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="filter-group">
                <h3 className="filter-group-title">Price Budget</h3>
                <div className="filter-chip-grid" style={{ marginBottom: '0.65rem' }}>
                  {pricePresets.map((pr) => (
                    <button
                      key={pr.val}
                      type="button"
                      className={`filter-toggle-chip${filters.maxPrice === pr.val ? ' is-active' : ''}`}
                      onClick={() => setFilters((f) => ({ ...f, maxPrice: pr.val }))}
                    >
                      {pr.label}
                    </button>
                  ))}
                </div>
                <input
                  type="range"
                  min="50"
                  max="3000"
                  step="50"
                  value={filters.maxPrice}
                  aria-label="Maximum price filter"
                  style={{ width: '100%', accentColor: 'var(--color-primary)' }}
                  onChange={(e) => setFilters((f) => ({ ...f, maxPrice: Number(e.target.value) }))}
                />
                <div
                  style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginTop: '0.2rem' }}
                >
                  <span>₹50</span>
                  <strong>Up to ₹{filters.maxPrice.toLocaleString('en-IN')}</strong>
                </div>
              </div>

              <div className="filter-group">
                <h3 className="filter-group-title">Highlights</h3>
                <div className="filter-check-list">
                  <label className="filter-check">
                    <input
                      type="checkbox"
                      checked={filters.coldChainOnly}
                      onChange={(e) => setFilters((f) => ({ ...f, coldChainOnly: e.target.checked }))}
                    />
                    2°C–8°C Cold-Chain
                  </label>
                  <label className="filter-check">
                    <input
                      type="checkbox"
                      checked={filters.dpcoOnly}
                      onChange={(e) => setFilters((f) => ({ ...f, dpcoOnly: e.target.checked }))}
                    />
                    DPCO / NLEM
                  </label>
                  <label className="filter-check">
                    <input
                      type="checkbox"
                      checked={filters.minDiscount}
                      onChange={(e) => setFilters((f) => ({ ...f, minDiscount: e.target.checked }))}
                    />
                    15%+ Off
                  </label>
                </div>
              </div>
            </aside>

            <div>
              <div className="catalogue-toolbar">
                <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                  Showing <strong>{filtered.length}</strong> products
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <label
                    htmlFor="sortSelect"
                    style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-text-secondary)' }}
                  >
                    Sort:
                  </label>
                  <select
                    id="sortSelect"
                    className="form-control"
                    style={{ width: 'auto', padding: '0.42rem 0.75rem', fontSize: '0.8rem' }}
                    value={filters.sort}
                    onChange={(e) => setFilters((f) => ({ ...f, sort: e.target.value }))}
                  >
                    <option value="featured">Recommended</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="discount-desc">Highest Discount</option>
                  </select>
                </div>
              </div>

              <div className="active-filters-bar">
                {chips.map((c) => (
                  <button
                    key={c.key}
                    type="button"
                    className="filter-chip"
                    onClick={() => handleClearChip(c.key)}
                  >
                    <span>{c.label}</span>
                    <span aria-hidden="true">✕</span>
                  </button>
                ))}
              </div>

              <div className="product-grid">
                {filtered.length === 0 ? (
                  <div className="empty-state" style={{ gridColumn: '1/-1' }}>
                    <h3 style={{ margin: '0 0 0.35rem' }}>No matching products found</h3>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => onResetFilters(catObj.id)}
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  filtered.map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      cart={cart}
                      onNavigate={onNavigate}
                      onAddToCart={onAddToCart}
                      onUpdateQty={onUpdateQty}
                    />
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
