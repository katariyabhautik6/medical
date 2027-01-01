import React, { useState } from 'react';
import { PRODUCTS, UP_HUBS } from '../data/pharmacyData';
import { formatInr } from '../utils/compliance.jsx';
import ProductCard from '../components/ProductCard';
import { OrderReceiptView } from './CheckoutPage';

export default function AccountPage({
  appState,
  hub,
  onNavigate,
  onAuthSubmit,
  onSignOut,
  onUpdateProfile,
  onReorder,
  onCancelOrder,
  onAddToCart,
  onUpdateQty
}) {
  const [authMode, setAuthMode] = useState('login');
  const [authName, setAuthName] = useState('');
  const [authPhone, setAuthPhone] = useState('');
  const [authEmail, setAuthEmail] = useState((appState.user && appState.user.email) || '');
  const [authPass, setAuthPass] = useState('');

  const [profName, setProfName] = useState((appState.user && appState.user.name) || '');
  const [profPhone, setProfPhone] = useState((appState.user && appState.user.phone) || '');
  const [invoiceOrder, setInvoiceOrder] = useState(null);

  if (invoiceOrder) {
    const orderHub = UP_HUBS.find((h) => h.city === invoiceOrder.hubCity) || hub;
    return (
      <OrderReceiptView
        order={invoiceOrder}
        hub={orderHub}
        onNavigate={(route) => {
          setInvoiceOrder(null);
          onNavigate(route);
        }}
      />
    );
  }

  if (!appState.user || !appState.user.isSignedIn) {
    return (
      <>
        <div className="breadcrumb-bar">
          <div className="container breadcrumb-trail">
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => onNavigate('/home')}>
              Home
            </button>
            <span>/</span>
            <strong>Sign In / Create Account</strong>
          </div>
        </div>
        <section className="section page-enter">
          <div className="container page-card" style={{ maxWidth: '460px' }}>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.1rem' }}>
              <button
                type="button"
                className={`btn ${authMode === 'login' ? 'btn-primary' : 'btn-outline'} btn-sm`}
                style={{ flex: 1 }}
                onClick={() => setAuthMode('login')}
              >
                Sign In
              </button>
              <button
                type="button"
                className={`btn ${authMode === 'signup' ? 'btn-primary' : 'btn-outline'} btn-sm`}
                style={{ flex: 1 }}
                onClick={() => setAuthMode('signup')}
              >
                Create Account
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onAuthSubmit({
                  mode: authMode,
                  name: authName.trim(),
                  phone: authPhone.trim(),
                  email: authEmail.trim()
                });
              }}
            >
              {authMode === 'signup' && (
                <>
                  <div className="form-group">
                    <label className="form-label" htmlFor="authName">Full Name</label>
                    <input
                      type="text"
                      id="authName"
                      className="form-control"
                      required
                      placeholder="Ananya Pandey"
                      value={authName}
                      onChange={(e) => setAuthName(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="authPhone">Mobile Number</label>
                    <input
                      type="tel"
                      id="authPhone"
                      className="form-control"
                      required
                      placeholder="+91 98390 00000"
                      value={authPhone}
                      onChange={(e) => setAuthPhone(e.target.value)}
                    />
                  </div>
                </>
              )}
              <div className="form-group">
                <label className="form-label" htmlFor="authEmail">Email Address</label>
                <input
                  type="email"
                  id="authEmail"
                  className="form-control"
                  required
                  placeholder="you@example.in"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="authPass">Password</label>
                <input
                  type="password"
                  id="authPass"
                  className="form-control"
                  required
                  minLength={6}
                  placeholder="Enter your password"
                  value={authPass}
                  onChange={(e) => setAuthPass(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-primary btn-block btn-lg">
                {authMode === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            </form>
          </div>
        </section>
      </>
    );
  }

  const wishlistItems = (appState.wishlist || [])
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <>
      <div className="breadcrumb-bar">
        <div className="container breadcrumb-trail">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onNavigate('/home')}>
            Home
          </button>
          <span>/</span>
          <strong>My Account &amp; Orders</strong>
        </div>
      </div>

      <section className="section page-enter">
        <div className="container" style={{ display: 'grid', gap: '1.5rem' }}>
          <div
            className="page-card"
            style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}
          >
            <div>
              <h1 style={{ margin: 0, fontSize: '1.3rem' }}>{appState.user.name}</h1>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                {appState.user.email} · {appState.user.phone}
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('/upload-rx')}>
                My Prescriptions ({appState.prescriptions.length})
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ color: '#b91c1c' }}
                onClick={onSignOut}
              >
                Sign Out
              </button>
            </div>
          </div>

          <div className="page-card">
            <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.05rem' }}>Edit Profile</h2>
            <form
              className="form-grid-2"
              onSubmit={(e) => {
                e.preventDefault();
                onUpdateProfile(profName.trim(), profPhone.trim());
              }}
            >
              <div className="form-group">
                <label className="form-label" htmlFor="profName">Full Name</label>
                <input
                  type="text"
                  id="profName"
                  className="form-control"
                  value={profName}
                  onChange={(e) => setProfName(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="profPhone">Mobile Number</label>
                <input
                  type="text"
                  id="profPhone"
                  className="form-control"
                  value={profPhone}
                  onChange={(e) => setProfPhone(e.target.value)}
                  required
                />
              </div>
              <div style={{ gridColumn: '1/-1' }}>
                <button type="submit" className="btn btn-primary btn-sm">Save Changes</button>
              </div>
            </form>
          </div>

          {wishlistItems.length > 0 && (
            <div>
              <h2 style={{ margin: '0 0 0.85rem', fontSize: '1.15rem' }}>
                Saved Wishlist ({wishlistItems.length})
              </h2>
              <div className="product-grid-4">
                {wishlistItems.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    cart={appState.cart}
                    onNavigate={onNavigate}
                    onAddToCart={onAddToCart}
                    onUpdateQty={onUpdateQty}
                  />
                ))}
              </div>
            </div>
          )}

          <div>
            <h2 style={{ margin: '0 0 0.85rem', fontSize: '1.15rem' }}>
              Order History ({appState.orders.length})
            </h2>
            <div style={{ display: 'grid', gap: '0.85rem' }}>
              {appState.orders.length === 0 ? (
                <div className="empty-state"><p>No orders placed yet.</p></div>
              ) : (
                appState.orders.map((ord) => {
                  const canCancel = ord.status !== 'Delivered' && ord.status !== 'Cancelled';
                  return (
                    <div key={ord.id} className="page-card">
                      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        <div>
                          <strong style={{ fontSize: '0.95rem' }}>{ord.id}</strong>
                          <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                            {new Date(ord.createdAt).toLocaleDateString('en-IN')} · Hub: {ord.hubCity}
                          </div>
                        </div>
                        <span
                          className={`badge ${
                            ord.status === 'Delivered'
                              ? 'badge-otc'
                              : ord.status === 'Cancelled'
                              ? 'badge-rx-h1'
                              : 'badge-rx-h'
                          }`}
                        >
                          {ord.status}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.84rem', color: 'var(--color-text-secondary)', marginBottom: '0.65rem' }}>
                        {ord.items.map((i) => `${i.name} × ${i.qty}`).join(', ')} —{' '}
                        <strong>{formatInr(ord.total)}</strong>
                        {ord.h1RegisterRef && (
                          <div>Schedule H1 Register Ref: <strong>{ord.h1RegisterRef}</strong></div>
                        )}
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => onReorder(ord)}
                        >
                          Reorder
                        </button>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => setInvoiceOrder(ord)}
                        >
                          Tax Invoice
                        </button>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => onNavigate('/delivery')}
                        >
                          Track Delivery
                        </button>
                        {canCancel && (
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm"
                            style={{ color: '#b91c1c' }}
                            onClick={() => onCancelOrder(ord.id)}
                          >
                            Cancel Order
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
