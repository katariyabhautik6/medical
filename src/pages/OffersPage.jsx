import React from 'react';
import { OFFERS } from '../data/pharmacyData';

export default function OffersPage({ appliedCoupon, onNavigate, onUseOffer }) {
  return (
    <>
      <div className="breadcrumb-bar">
        <div className="container breadcrumb-trail">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onNavigate('/home')}>
            Home
          </button>
          <span>/</span>
          <strong>Offers &amp; Coupon Codes</strong>
        </div>
      </div>

      <section className="section page-enter">
        <div className="container" style={{ display: 'grid', gap: '1.5rem' }}>
          <div>
            <h1 className="section-title">Offers &amp; Coupon Codes</h1>
            <p className="section-subtitle">Tap any coupon to apply directly to your cart.</p>
          </div>
          <div className="product-grid-4">
            {OFFERS.map((o) => {
              const isApplied = (appliedCoupon || '').toUpperCase() === o.code;
              return (
                <div key={o.code} className="page-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="badge badge-offer">{o.code}</span>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-primary-dark)' }}>
                      {isApplied ? '✓ Active in Cart' : 'Verified Offer'}
                    </span>
                  </div>
                  <h2 style={{ margin: 0, fontSize: '1.05rem' }}>{o.title}</h2>
                  <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--color-text-secondary)' }}>{o.desc}</p>
                  <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
                    <button
                      type="button"
                      className={`btn ${isApplied ? 'btn-outline' : 'btn-primary'} btn-sm`}
                      onClick={() => onUseOffer(o.code)}
                    >
                      {isApplied ? 'Applied to Cart' : 'Apply & Go to Cart'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
