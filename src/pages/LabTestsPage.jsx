import React, { useState } from 'react';
import { LAB_PACKAGES } from '../data/pharmacyData';
import { formatInr } from '../utils/compliance.jsx';

export default function LabTestsPage({ hub, cart, onNavigate, onAddToCart }) {
  const [slot, setSlot] = useState('Tomorrow 7:00 AM – 9:00 AM');

  return (
    <>
      <div className="breadcrumb-bar">
        <div className="container breadcrumb-trail">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onNavigate('/home')}>
            Home
          </button>
          <span>/</span>
          <strong>Lab Tests &amp; Health Checkups</strong>
        </div>
      </div>

      <section className="section page-enter">
        <div className="container" style={{ display: 'grid', gap: '1.5rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
            <div>
              <h1 className="section-title">Diagnostics &amp; NABL Lab Tests ({hub.city})</h1>
              <p className="section-subtitle">
                Select your preferred home collection slot and add any checkup package to your cart.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <label htmlFor="labSlotSelect" style={{ fontSize: '0.8rem', fontWeight: 700 }}>
                Collection Slot:
              </label>
              <select
                id="labSlotSelect"
                className="form-control"
                style={{ width: 'auto', padding: '0.45rem 0.75rem', fontSize: '0.82rem' }}
                value={slot}
                onChange={(e) => setSlot(e.target.value)}
              >
                <option value="Tomorrow 7:00 AM – 9:00 AM">Tomorrow 7:00 AM – 9:00 AM</option>
                <option value="Tomorrow 9:00 AM – 11:00 AM">Tomorrow 9:00 AM – 11:00 AM</option>
                <option value="Tomorrow 4:00 PM – 6:00 PM">Tomorrow 4:00 PM – 6:00 PM</option>
              </select>
            </div>
          </div>

          <div className="product-grid">
            {LAB_PACKAGES.map((l) => {
              const pct = Math.round(((l.mrp - l.price) / l.mrp) * 100);
              const inCart = cart.some((c) => c.id === l.id);
              return (
                <div key={l.id} className="page-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <img src={l.image} alt={l.name} style={{ width: '64px', height: '64px', objectFit: 'contain' }} />
                    <div>
                      <span className="badge badge-otc">{l.labPartner}</span>
                      <h2 style={{ margin: '0.3rem 0 0', fontSize: '1rem' }}>{l.name}</h2>
                    </div>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                    {l.reportTime} · Free home pickup ({hub.city})
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginTop: 'auto',
                      paddingTop: '0.65rem',
                      borderTop: '1px dashed var(--color-border)'
                    }}
                  >
                    <div>
                      <strong style={{ fontSize: '1.15rem' }}>{formatInr(l.price)}</strong>
                      <s style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', marginLeft: '0.35rem' }}>
                        {formatInr(l.mrp)}
                      </s>
                      <span className="discount-tag" style={{ marginLeft: '0.35rem' }}>{pct}% OFF</span>
                    </div>
                    <button
                      type="button"
                      className={`btn ${inCart ? 'btn-outline' : 'btn-primary'} btn-sm`}
                      onClick={(e) => onAddToCart(l.id, 1, e.currentTarget, false, slot)}
                    >
                      {inCart ? '✓ Added to Cart' : 'Add to Cart'}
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
