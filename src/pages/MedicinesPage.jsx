import React from 'react';
import { PRODUCTS } from '../data/pharmacyData';
import ProductCard from '../components/ProductCard';

export default function MedicinesPage({ hub, cart, onNavigate, onAddToCart, onUpdateQty }) {
  const rxMeds = PRODUCTS.filter(
    (p) => p.category === 'prescription' || p.category === 'diabetes-cardiac' || p.category === 'otc-pain'
  );

  return (
    <>
      <div className="breadcrumb-bar">
        <div
          className="container"
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}
        >
          <div className="breadcrumb-trail">
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => onNavigate('/home')}>
              Home
            </button>
            <span>/</span>
            <strong>Order Medicines Online</strong>
          </div>
          <button type="button" className="btn btn-accent btn-sm" onClick={() => onNavigate('/upload-rx')}>
            Upload Prescription (Rx)
          </button>
        </div>
      </div>

      <section className="pe-hero-section page-enter" style={{ paddingBlock: '2rem' }}>
        <div
          className="container"
          style={{ display: 'grid', gap: '1.25rem', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', alignItems: 'center' }}
        >
          <div>
            <h1 style={{ margin: '0 0 0.5rem', fontSize: '1.75rem' }}>
              Get medicines fast with superfast delivery in {hub.city}
            </h1>
            <p style={{ margin: '0 0 1rem', color: 'var(--color-text-secondary)', fontSize: '0.92rem' }}>
              Supervised by {hub.pharmacistName} ({hub.uppcRegNo}) · Form 20 &amp; 21 Licensed UP Dispensary.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-primary" onClick={() => onNavigate('/upload-rx')}>
                Order via Prescription
              </button>
              <button type="button" className="btn btn-outline" onClick={() => onNavigate('/compliance')}>
                Verify UP Licence
              </button>
            </div>
          </div>
          <div className="page-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <img
              src="https://pe-mum-retention-prod.s3.ap-south-1.amazonaws.com/store_assets/tile/Medicine.png?dim=512x512&q=95"
              alt="Medicines"
              style={{ width: '78px', height: '78px', objectFit: 'contain' }}
            />
            <div>
              <strong style={{ display: 'block', fontSize: '0.95rem' }}>Verified Rx &amp; OTC Dispensing</strong>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                Upload a valid doctor prescription for Schedule H &amp; H1 medicines.
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">All Medicines ({rxMeds.length})</h2>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('/category/all')}>
              Filter Full Catalogue →
            </button>
          </div>
          <div className="product-grid-4">
            {rxMeds.map((p) => (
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
