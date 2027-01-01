import React, { useState, useEffect } from 'react';
import { UP_HUBS } from '../data/pharmacyData';
import MapLocatorWidget from '../components/MapLocatorWidget';

export default function DeliveryPage({
  hub,
  appState,
  onNavigate,
  onPickHub,
  onLocationResolved
}) {
  const loc = appState.activeLocation || {
    query: `${hub.area}, ${hub.city} ${hub.pincode}`,
    label: `${hub.city} · ${hub.pincode}`
  };
  const latestOrder = appState.orders[0];
  const [trackInput, setTrackInput] = useState(latestOrder ? latestOrder.id : '');
  const [trackedId, setTrackedId] = useState(latestOrder ? latestOrder.id : '');

  useEffect(() => {
    if (latestOrder && !trackInput) {
      setTrackInput(latestOrder.id);
      setTrackedId(latestOrder.id);
    }
  }, [latestOrder?.id]);

  const trackedOrder = trackedId
    ? appState.orders.find((o) => o.id.toLowerCase() === trackedId.toLowerCase())
    : null;

  return (
    <>
      <div className="breadcrumb-bar">
        <div className="container breadcrumb-trail">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onNavigate('/home')}>
            Home
          </button>
          <span>/</span>
          <strong>Express Delivery, Google Map &amp; Order Tracking</strong>
        </div>
      </div>

      <section className="section page-enter">
        <div className="container" style={{ display: 'grid', gap: '1.5rem' }}>
          <div className="delivery-panel is-map-panel">
            <MapLocatorWidget
              idPrefix="deliveryMap"
              initialQuery={loc.query || `${hub.area}, ${hub.city} ${hub.pincode}`}
              initialHub={hub}
              savedAddresses={appState.addresses}
              submitLabel="Search & 3D Route"
              onLocationResolved={(resolved) =>
                onLocationResolved(
                  resolved,
                  `3D Route & Google Map updated: ${resolved.roadKm} km from ${resolved.hub.city} Medical`
                )
              }
              headerContent={
                <div>
                  <h1 className="section-title" style={{ marginBottom: '0.3rem' }}>
                    UP 3D Delivery Map &amp; Address Locator
                  </h1>
                  <p className="section-subtitle" style={{ marginBottom: '0.25rem' }}>
                    Active Delivery Location: <strong>{loc.label}</strong> · Nearest Medical Hub:{' '}
                    <strong>{hub.city} ({hub.pincode})</strong>
                  </p>
                </div>
              }
            />

            <div className="delivery-modes-grid" style={{ paddingTop: '0.75rem', borderTop: '1px solid var(--color-border)' }}>
              <div className="delivery-mode-card">
                <span className="badge badge-otc" style={{ marginBottom: '0.3rem' }}>2–4 Hours Express</span>
                <strong style={{ display: 'block', fontSize: '0.88rem' }}>City Hub Dispatch</strong>
                <span style={{ fontSize: '0.76rem', color: 'var(--color-text-secondary)' }}>
                  Free above ₹499 · Tamper-proof pack
                </span>
              </div>
              <div className="delivery-mode-card">
                <span className="badge badge-cold" style={{ marginBottom: '0.3rem' }}>2°C–8°C Cold-Chain</span>
                <strong style={{ display: 'block', fontSize: '0.88rem' }}>Insulin &amp; Biologics</strong>
                <span style={{ fontSize: '0.76rem', color: 'var(--color-text-secondary)' }}>
                  Insulated cold-pack delivery ({hub.fridgeTemp})
                </span>
              </div>
              <div className="delivery-mode-card">
                <span className="badge badge-rx-h" style={{ marginBottom: '0.3rem' }}>Pharmacist Verified</span>
                <strong style={{ display: 'block', fontSize: '0.88rem' }}>UPPC Supervision</strong>
                <span style={{ fontSize: '0.76rem', color: 'var(--color-text-secondary)' }}>
                  {hub.pharmacistName} ({hub.uppcRegNo})
                </span>
              </div>
            </div>

            <div style={{ paddingTop: '0.75rem', borderTop: '1px solid var(--color-border)' }}>
              <strong style={{ display: 'block', fontSize: '0.95rem', marginBottom: '0.5rem' }}>
                Live Order Tracker
              </strong>
              <form
                style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}
                onSubmit={(e) => {
                  e.preventDefault();
                  setTrackedId(trackInput.trim());
                }}
              >
                <input
                  type="text"
                  className="form-control"
                  placeholder={`Enter Order ID (e.g. ${latestOrder ? latestOrder.id : 'ORD-UP-2026-8841'})`}
                  value={trackInput}
                  onChange={(e) => setTrackInput(e.target.value)}
                  style={{ flex: 1, minWidth: '220px' }}
                />
                <button type="submit" className="btn btn-accent">Track Order</button>
              </form>

              {trackedId && (
                <div style={{ marginTop: '0.75rem' }}>
                  {!trackedOrder ? (
                    <div className="form-error">
                      Order ID "{trackedId}" not found in your account history.
                    </div>
                  ) : (
                    <div
                      style={{
                        background: 'var(--color-primary-50)',
                        border: '1px solid #b2dad7',
                        borderRadius: '10px',
                        padding: '0.9rem',
                        fontSize: '0.82rem'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        <strong>{trackedOrder.id} · {trackedOrder.hubCity} Hub</strong>
                        <span
                          className={`badge ${
                            trackedOrder.status === 'Delivered'
                              ? 'badge-otc'
                              : trackedOrder.status === 'Cancelled'
                              ? 'badge-rx-h1'
                              : 'badge-rx-h'
                          }`}
                        >
                          {trackedOrder.status}
                        </span>
                      </div>

                      {trackedOrder.status === 'Cancelled' ? (
                        <div>This order was cancelled.</div>
                      ) : (
                        <div className="checkout-stepper" style={{ marginBottom: '0.4rem' }}>
                          <div className="step-pill is-done">1. Placed</div>
                          <div
                            className={`step-pill ${
                              trackedOrder.status.includes('Verified') || trackedOrder.status === 'Delivered'
                                ? 'is-done'
                                : 'is-active'
                            }`}
                          >
                            2. Pharmacist Check
                          </div>
                          <div
                            className={`step-pill ${
                              trackedOrder.status === 'Delivered'
                                ? 'is-done'
                                : trackedOrder.status.includes('Verified')
                                ? 'is-active'
                                : ''
                            }`}
                          >
                            3. Out for Delivery
                          </div>
                          <div className={`step-pill ${trackedOrder.status === 'Delivered' ? 'is-done' : ''}`}>
                            4. Delivered
                          </div>
                        </div>
                      )}
                      <div>Delivering to: {trackedOrder.addressSummary}</div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div>
            <h2 className="section-title" style={{ marginBottom: '0.85rem' }}>
              Select Your Uttar Pradesh Hub
            </h2>
            <div className="product-grid">
              {UP_HUBS.map((h) => {
                const isCurrent = h.id === appState.hubId;
                return (
                  <button
                    key={h.id}
                    type="button"
                    className="page-card"
                    style={{
                      textAlign: 'left',
                      borderColor: isCurrent ? 'var(--color-primary)' : 'var(--color-border)',
                      background: isCurrent ? 'var(--color-primary-50)' : 'var(--color-surface)'
                    }}
                    onClick={() => onPickHub(h.id)}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                      <strong>{h.city} · {h.area}</strong>
                      <span className={`badge ${isCurrent ? 'badge-otc' : 'badge-rx-h'}`}>
                        {isCurrent ? '✓ Active Hub' : h.pincode}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>{h.deliveryEta}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '0.2rem' }}>
                      Form 20: {h.form20} · Pharmacist: {h.pharmacistName}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
