import React, { useState } from 'react';
import { PRODUCTS, LAB_PACKAGES } from '../data/pharmacyData';
import {
  ScheduleBadge,
  analyzeCartCompliance,
  computeCartTotals,
  findCatalogItem,
  formatInr
} from '../utils/compliance.jsx';

export default function CartPage({
  appState,
  hub,
  onNavigate,
  onAddToCart,
  onUpdateQty,
  onRemoveFromCart,
  onApplyCoupon,
  onClearCart,
  onSaveForLater,
  onMoveSavedToCart,
  onDetachRx
}) {
  const [promoInput, setPromoInput] = useState(appState.appliedCoupon || '');

  const totals = computeCartTotals(appState, PRODUCTS, LAB_PACKAGES);
  const activeRx = appState.prescriptions.find((r) => r.id === appState.activeRxId) || null;
  const compliance = analyzeCartCompliance(appState.cart, PRODUCTS, activeRx);

  const freeThreshold = 499;
  const progressPct = Math.min(100, Math.round((totals.subtotal / freeThreshold) * 100));
  const remainingForFree = Math.max(0, freeThreshold - totals.subtotal);

  const addOnIds = ['otc-electral-ors', 'otc-hansaplast-strips', 'dev-digital-thermometer', 'otc-dettol-liquid'];
  const addOns = addOnIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p) => p && !appState.cart.some((c) => c.id === p.id));

  const savedItems = (appState.savedForLater || [])
    .map((id) => findCatalogItem(id, PRODUCTS, LAB_PACKAGES))
    .filter(Boolean);

  if (!totals.detailedItems.length) {
    return (
      <>
        <div className="breadcrumb-bar">
          <div className="container breadcrumb-trail">
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => onNavigate('/home')}>
              Home
            </button>
            <span>/</span>
            <strong>Shopping Cart</strong>
          </div>
        </div>
        <section className="section page-enter">
          <div className="container" style={{ display: 'grid', gap: '1.5rem' }}>
            <div className="empty-state">
              <h1 style={{ margin: '0 0 0.4rem' }}>Your Cart is Empty</h1>
              <p style={{ margin: '0 0 1rem', color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                Add medicines, lab checkups, or healthcare devices to begin checkout.
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <button type="button" className="btn btn-primary" onClick={() => onNavigate('/category/all')}>
                  Browse Store
                </button>
                <button type="button" className="btn btn-accent" onClick={() => onNavigate('/upload-rx')}>
                  Upload Prescription
                </button>
              </div>
            </div>

            {savedItems.length > 0 && (
              <div className="page-card">
                <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.1rem' }}>
                  Saved for Later ({savedItems.length})
                </h2>
                <div className="product-grid-4">
                  {savedItems.map((s) => (
                    <div key={s.id} className="page-card" style={{ padding: '0.85rem' }}>
                      <strong style={{ fontSize: '0.88rem', display: 'block' }}>{s.name}</strong>
                      <div style={{ fontSize: '0.78rem', color: 'var(--color-text-secondary)', margin: '0.25rem 0 0.6rem' }}>
                        {formatInr(s.price)}
                      </div>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm btn-block"
                        onClick={() => onMoveSavedToCart(s.id)}
                      >
                        Move to Cart
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </>
    );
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
            <strong>Shopping Cart</strong>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              style={{ color: '#b91c1c' }}
              onClick={onClearCart}
            >
              Clear Cart
            </button>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('/category/all')}>
              + Add More Items
            </button>
          </div>
        </div>
      </div>

      <section className="section page-enter">
        <div className="container" style={{ display: 'grid', gap: '1.5rem' }}>
          <div className="cart-page-grid">
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <div className="page-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', fontSize: '0.86rem' }}>
                  <strong>
                    {remainingForFree === 0 || appState.appliedCoupon === 'FREEDEL'
                      ? '✓ FREE Express UP Delivery unlocked!'
                      : `Add ${formatInr(remainingForFree)} more for FREE Express Delivery`}
                  </strong>
                  <span style={{ fontSize: '0.78rem', color: 'var(--color-text-secondary)' }}>
                    Hub: {hub.city}
                  </span>
                </div>
                <div className="delivery-progress-track">
                  <div
                    className="delivery-progress-fill"
                    style={{ width: `${appState.appliedCoupon === 'FREEDEL' ? 100 : progressPct}%` }}
                  />
                </div>
              </div>

              {compliance.requiresRx ? (
                activeRx ? (
                  <div style={{ background: 'var(--color-accent-light)', border: '1px solid #99f6e4', borderRadius: '10px', padding: '0.75rem 0.9rem', fontSize: '0.82rem' }}>
                    <strong>✓ Prescription Attached:</strong> {activeRx.doctorName} ({activeRx.rmpRegNo})
                    <div style={{ marginTop: '0.45rem', display: 'flex', gap: '0.5rem' }}>
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('/upload-rx')}>
                        Change Rx
                      </button>
                      <button type="button" className="btn btn-ghost btn-sm" onClick={onDetachRx}>
                        Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="h1-inline-warning" style={{ margin: 0 }}>
                    <strong>Prescription Required:</strong> Please attach a valid Rx for{' '}
                    {compliance.rxItems.join(', ')}.
                    <div style={{ marginTop: '0.5rem' }}>
                      <button type="button" className="btn btn-accent btn-sm" onClick={() => onNavigate('/upload-rx')}>
                        Upload Prescription →
                      </button>
                    </div>
                  </div>
                )
              ) : (
                <div style={{ background: 'var(--color-primary-50)', border: '1px solid #cce3f2', borderRadius: '10px', padding: '0.75rem 0.9rem', fontSize: '0.82rem' }}>
                  <strong>✓ Ready for Express Dispatch:</strong> No prescription needed for these items.
                </div>
              )}

              {compliance.hasColdChain && (
                <div style={{ background: 'var(--color-cold-bg)', border: '1px solid #bae6fd', borderRadius: '10px', padding: '0.75rem 0.9rem', fontSize: '0.8rem', color: '#0369a1' }}>
                  <strong>Cold-Chain Protection:</strong> 2°C–8°C insulated gel-pack included (
                  {totals.coldChainFee ? '₹35 fee; FREE above ₹799' : 'FREE'}).
                </div>
              )}

              <div className="page-card">
                <h1 style={{ margin: '0 0 0.5rem', fontSize: '1.2rem' }}>
                  Cart Items ({totals.detailedItems.length})
                </h1>
                {totals.detailedItems.map((item) => (
                  <div key={item.id} className="cart-item-row">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="cart-item-thumb"
                      style={item.itemType === 'product' ? { cursor: 'pointer' } : undefined}
                      onClick={() => item.itemType === 'product' && onNavigate(`/product/${item.id}`)}
                      onError={(e) => {
                        if (item.fallbackImage && e.currentTarget.dataset.fbApplied !== '1') {
                          e.currentTarget.dataset.fbApplied = '1';
                          e.currentTarget.src = item.fallbackImage;
                        }
                      }}
                    />
                    <div style={{ flex: 1, minWidth: '200px' }}>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.3rem' }}>
                        {item.itemType === 'lab' ? (
                          <span className="badge badge-otc">NABL Home Lab Test</span>
                        ) : (
                          <ScheduleBadge schedule={item.schedule} />
                        )}
                        {item.coldChain && <span className="badge badge-cold">2°C–8°C Cold-Chain</span>}
                      </div>
                      <strong
                        style={{ fontSize: '0.95rem', cursor: item.itemType === 'product' ? 'pointer' : undefined }}
                        onClick={() => item.itemType === 'product' && onNavigate(`/product/${item.id}`)}
                      >
                        {item.name}
                      </strong>
                      <div style={{ fontSize: '0.78rem', color: 'var(--color-text-secondary)' }}>
                        {item.packSize} · {item.brand}
                        {item.metaSlot && (
                          <>
                            {' · '}Slot: <strong>{item.metaSlot}</strong>
                          </>
                        )}
                      </div>
                      <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.45rem' }}>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          style={{ padding: '0.2rem 0.4rem' }}
                          onClick={() => onSaveForLater(item.id)}
                        >
                          Save for later
                        </button>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          style={{ padding: '0.2rem 0.4rem', color: '#b91c1c' }}
                          onClick={() => onRemoveFromCart(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.45rem', marginLeft: 'auto' }}>
                      <div className="qty-stepper">
                        <button type="button" aria-label="Decrease" onClick={() => onUpdateQty(item.id, -1)}>
                          −
                        </button>
                        <span>{item.qty}</span>
                        <button
                          type="button"
                          aria-label="Increase"
                          onClick={(e) => onAddToCart(item.id, undefined, e.currentTarget, true)}
                        >
                          +
                        </button>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <strong style={{ fontSize: '1rem' }}>{formatInr(item.price * item.qty)}</strong>
                        {item.mrp > item.price && (
                          <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                            <s>{formatInr(item.mrp * item.qty)}</s>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {addOns.length > 0 && (
                <div className="page-card">
                  <h2 style={{ margin: '0 0 0.85rem', fontSize: '1rem' }}>
                    Frequently Bought Together
                  </h2>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '0.75rem' }}>
                    {addOns.map((a) => (
                      <div
                        key={a.id}
                        style={{
                          border: '1px solid var(--color-border)',
                          borderRadius: '10px',
                          padding: '0.75rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.4rem'
                        }}
                      >
                        <img
                          src={a.image}
                          alt={a.name}
                          style={{ height: '72px', objectFit: 'contain', margin: '0 auto' }}
                          onError={(e) => {
                            if (a.fallbackImage && e.currentTarget.dataset.fbApplied !== '1') {
                              e.currentTarget.dataset.fbApplied = '1';
                              e.currentTarget.src = a.fallbackImage;
                            }
                          }}
                        />
                        <strong style={{ fontSize: '0.82rem' }}>{a.name}</strong>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                          <strong>{formatInr(a.price)}</strong>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={(e) => onAddToCart(a.id, undefined, e.currentTarget)}
                          >
                            + Add
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {savedItems.length > 0 && (
                <div className="page-card">
                  <h2 style={{ margin: '0 0 0.75rem', fontSize: '1rem' }}>
                    Saved for Later ({savedItems.length})
                  </h2>
                  <div style={{ display: 'grid', gap: '0.6rem' }}>
                    {savedItems.map((s) => (
                      <div
                        key={s.id}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '0.75rem',
                          borderBottom: '1px solid var(--color-surface-alt)',
                          paddingBottom: '0.5rem'
                        }}
                      >
                        <div>
                          <strong style={{ fontSize: '0.86rem' }}>{s.name}</strong>
                          <div style={{ fontSize: '0.76rem', color: 'var(--color-text-secondary)' }}>
                            {formatInr(s.price)} · {s.packSize}
                          </div>
                        </div>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => onMoveSavedToCart(s.id)}
                        >
                          Move to Cart
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div style={{ display: 'grid', gap: '1.25rem', position: 'sticky', top: '96px' }}>
              <div className="page-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
                  <h2 style={{ margin: 0, fontSize: '1.05rem' }}>Promo Code</h2>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    style={{ color: 'var(--color-primary-dark)' }}
                    onClick={() => onNavigate('/offers')}
                  >
                    View Offers →
                  </button>
                </div>
                <form
                  style={{ display: 'flex', gap: '0.5rem' }}
                  onSubmit={(e) => {
                    e.preventDefault();
                    onApplyCoupon(promoInput.trim().toUpperCase());
                  }}
                >
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter promo code"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    style={{ padding: '0.52rem 0.75rem', fontSize: '0.84rem' }}
                  />
                  <button type="submit" className="btn btn-primary btn-sm">Apply</button>
                </form>
                {appState.appliedCoupon && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.55rem', fontSize: '0.78rem', color: 'var(--color-accent-dark)', fontWeight: 700 }}>
                    <span>✓ {appState.appliedCoupon} applied</span>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      style={{ padding: '0.1rem 0.4rem' }}
                      onClick={() => {
                        setPromoInput('');
                        onApplyCoupon('');
                      }}
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>

              <div className="page-card">
                <h2 style={{ margin: '0 0 0.85rem', fontSize: '1.05rem' }}>Bill Summary</h2>
                <div style={{ display: 'grid', gap: '0.45rem', fontSize: '0.86rem', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Total MRP</span>
                    <span>{formatInr(totals.mrpTotal)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-accent-dark)' }}>
                    <span>Product Discount</span>
                    <span>−{formatInr(totals.mrpTotal - totals.subtotal)}</span>
                  </div>
                  {totals.promoDiscount > 0 && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-accent-dark)', fontWeight: 700 }}>
                      <span>Promo ({appState.appliedCoupon})</span>
                      <span>−{formatInr(totals.promoDiscount)}</span>
                    </div>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Delivery &amp; Cold-Chain</span>
                    <span>
                      {totals.deliveryFee === 0 ? (
                        <strong style={{ color: 'var(--color-accent-dark)' }}>FREE</strong>
                      ) : (
                        formatInr(totals.deliveryFee)
                      )}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.12rem', fontWeight: 700, paddingTop: '0.65rem', borderTop: '1px solid var(--color-border)' }}>
                    <span>Total Payable</span>
                    <span>{formatInr(totals.grandTotal)}</span>
                  </div>
                </div>

                {totals.totalSavings > 0 && (
                  <div className="badge badge-otc" style={{ width: '100%', justifyContent: 'center', padding: '0.45rem', marginBottom: '0.85rem' }}>
                    You Save {formatInr(totals.totalSavings)} on This Order
                  </div>
                )}

                <button
                  type="button"
                  className="btn btn-primary btn-block btn-lg"
                  disabled={!compliance.isRxAttached}
                  onClick={() => onNavigate('/checkout')}
                >
                  {compliance.isRxAttached ? 'Proceed to Checkout →' : 'Attach Prescription First'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
