import React, { useState, useEffect, useRef } from 'react';
import { PRODUCTS, LAB_PACKAGES } from '../data/pharmacyData';
import {
  DeterministicQrSvg,
  analyzeCartCompliance,
  computeCartTotals,
  formatInr,
  isValidUpPincode
} from '../utils/compliance.jsx';
import {
  buildGoogleEmbedUrl,
  buildGoogleExternalUrl,
  create3dDeliveryScene,
  resolveLocation
} from '../utils/maps';

export function OrderReceiptView({ order, hub, onNavigate }) {
  return (
    <section className="section page-enter">
      <div className="container page-card" style={{ maxWidth: '700px' }}>
        <div style={{ textAlign: 'center', paddingBottom: '1rem', borderBottom: '1px solid var(--color-border)' }}>
          <div
            style={{
              width: '58px',
              height: '58px',
              borderRadius: '50%',
              background: 'var(--color-accent-light)',
              color: 'var(--color-accent-dark)',
              display: 'grid',
              placeItems: 'center',
              fontSize: '1.7rem',
              margin: '0 auto 0.65rem'
            }}
          >
            ✓
          </div>
          <h1 style={{ margin: '0 0 0.25rem', fontSize: '1.45rem' }}>
            Order Confirmed &amp; Tax Invoice
          </h1>
          <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
            Order ID: <strong>{order.id}</strong> · <span className="badge badge-rx-h">{order.status}</span>
          </p>
        </div>

        <table className="specs-table" style={{ marginTop: '1rem' }}>
          <tbody>
            <tr><th>Dispensing UP Hub</th><td>{order.hubCity} ({hub.form20})</td></tr>
            <tr><th>Supervising Pharmacist</th><td>{order.pharmacistName}</td></tr>
            <tr><th>Delivery Address</th><td>{order.addressSummary}</td></tr>
            <tr><th>Items</th><td>{order.items.map((i) => `${i.name} × ${i.qty}`).join(', ')}</td></tr>
            <tr><th>Payment Method</th><td>{order.paymentMethod}</td></tr>
            {order.h1RegisterRef && (
              <tr><th>Schedule H1 Register Ref</th><td><strong>{order.h1RegisterRef}</strong></td></tr>
            )}
            <tr><th>Total Payable (incl. GST)</th><td><strong>{formatInr(order.total)}</strong></td></tr>
          </tbody>
        </table>

        <div className="no-print" style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-outline" onClick={() => window.print()}>
            Print / Save Invoice
          </button>
          <button type="button" className="btn btn-outline" onClick={() => onNavigate('/account')}>
            Order History
          </button>
          <button type="button" className="btn btn-primary" style={{ flex: 1 }} onClick={() => onNavigate('/home')}>
            Continue Shopping
          </button>
        </div>
      </div>
    </section>
  );
}

export default function CheckoutPage({
  appState,
  hub,
  onNavigate,
  onSelectAddress,
  onAddAddress,
  onOrderPlaced
}) {
  const [step, setStep] = useState(1);
  const [selectedPayment, setSelectedPayment] = useState('upi');
  const [placedOrder, setPlacedOrder] = useState(null);

  const [newLabel, setNewLabel] = useState('Home');
  const [newFullName, setNewFullName] = useState(appState.user.name || '');
  const [newPhone, setNewPhone] = useState('');
  const [newPin, setNewPin] = useState((appState.activeLocation && appState.activeLocation.pincode) || '');
  const [newCity, setNewCity] = useState((appState.activeLocation && appState.activeLocation.city) || hub.city);
  const [newLine1, setNewLine1] = useState((appState.activeLocation && appState.activeLocation.area) || '');
  const [addrSearchInput, setAddrSearchInput] = useState('');
  const [addrFormErr, setAddrFormErr] = useState('');

  const [upiId, setUpiId] = useState('aarav@okicici');
  const [cardNo, setCardNo] = useState('');
  const [cardExp, setCardExp] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [payErr, setPayErr] = useState('');

  const [selDistBadge, setSelDistBadge] = useState('Calculating km...');
  const canvas3dRef = useRef(null);
  const scene3dRef = useRef(null);

  const totals = computeCartTotals(appState, PRODUCTS, LAB_PACKAGES);
  const activeRx = appState.prescriptions.find((r) => r.id === appState.activeRxId) || null;
  const compliance = analyzeCartCompliance(appState.cart, PRODUCTS, activeRx);

  const selectedAddr =
    appState.addresses.find((a) => a.id === appState.selectedAddressId) || appState.addresses[0];
  const selectedQuery = selectedAddr
    ? `${selectedAddr.line1}, ${selectedAddr.city} ${selectedAddr.pincode}`
    : (appState.activeLocation && appState.activeLocation.query) || `${hub.area}, ${hub.city} ${hub.pincode}`;

  useEffect(() => {
    if (step !== 1 || placedOrder || !totals.detailedItems.length || !compliance.isRxAttached) return;
    const canvas = canvas3dRef.current;
    if (!canvas) return;

    const scene = create3dDeliveryScene(canvas, {
      hubCity: hub.city,
      homeLabel: selectedAddr ? `${selectedAddr.city} ${selectedAddr.pincode}` : hub.city,
      roadKm: 4.2,
      etaText: '19 mins'
    });
    scene3dRef.current = scene;

    let cancelled = false;
    resolveLocation(selectedQuery).then((r) => {
      if (cancelled) return;
      setSelDistBadge(`${r.roadKm} km · ~${r.etaText}`);
      scene.setRoute({
        hubCity: (r.hub && r.hub.city) || hub.city,
        homeLabel: (selectedAddr && `${selectedAddr.city} · ${selectedAddr.pincode}`) || r.shortLabel || selectedQuery,
        roadKm: r.roadKm,
        etaText: r.etaText
      });
    });

    return () => {
      cancelled = true;
      scene.destroy();
      scene3dRef.current = null;
    };
  }, [step, selectedQuery, placedOrder, totals.detailedItems.length, compliance.isRxAttached]);

  if (placedOrder) {
    return <OrderReceiptView order={placedOrder} hub={hub} onNavigate={onNavigate} />;
  }

  if (!totals.detailedItems.length) {
    return (
      <section className="section page-enter">
        <div className="container empty-state">
          <h2>No Items to Checkout</h2>
          <button type="button" className="btn btn-primary" onClick={() => onNavigate('/category/all')}>
            Shop Now
          </button>
        </div>
      </section>
    );
  }

  if (!compliance.isRxAttached) {
    return (
      <section className="section page-enter">
        <div className="container page-card" style={{ maxWidth: '620px' }}>
          <h1 style={{ margin: '0 0 0.5rem' }}>Prescription Required for Checkout</h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            Please attach a valid doctor prescription for {compliance.rxItems.join(', ')} before placing your order.
          </p>
          <button type="button" className="btn btn-accent" onClick={() => onNavigate('/upload-rx')}>
            Upload Prescription →
          </button>
        </div>
      </section>
    );
  }

  async function runAddrLookup() {
    const raw = addrSearchInput.trim();
    if (!raw) return;
    const res = await resolveLocation(raw);
    if (res.pincode) setNewPin(res.pincode);
    if (res.city) setNewCity(res.city);
    if (!newLine1.trim()) {
      setNewLine1(res.area || raw);
    } else if (res.area && !/^\d{6}$/.test(raw)) {
      setNewLine1(raw);
    }
  }

  const newMapPreviewQuery =
    `${newLine1} ${newCity} ${newPin}`.trim() ||
    (appState.activeLocation && appState.activeLocation.query) ||
    `${hub.city} ${hub.pincode}`;

  function handlePlaceOrder() {
    setPayErr('');
    if (selectedPayment === 'upi' && !upiId.includes('@')) {
      setPayErr('Enter a valid UPI ID.');
      return;
    }
    if (selectedPayment === 'card') {
      const digits = cardNo.replace(/\s+/g, '');
      const exp = cardExp.trim();
      const cvv = cardCvv.trim();
      if (digits.length < 12 || !/^\d{2}\/\d{2}$/.test(exp) || cvv.length < 3) {
        setPayErr('Please enter valid card number, MM/YY expiry, and CVV.');
        return;
      }
    }
    const addr = appState.addresses.find((a) => a.id === appState.selectedAddressId) || appState.addresses[0];
    const orderObj = {
      id: 'ORD-UP-2027-' + String(Math.floor(1000 + Math.random() * 9000)),
      createdAt: new Date().toISOString(),
      hubCity: hub.city,
      form20: hub.form20,
      pharmacistName: `${hub.pharmacistName} (${hub.uppcRegNo})`,
      items: totals.detailedItems.map((i) => ({
        id: i.id,
        name: i.name,
        qty: i.qty,
        price: i.price,
        schedule: i.schedule,
        coldChain: i.coldChain
      })),
      subtotal: totals.subtotal,
      discount: totals.promoDiscount,
      deliveryFee: totals.deliveryFee,
      total: totals.grandTotal,
      paymentMethod: selectedPayment === 'upi' ? 'UPI' : selectedPayment === 'card' ? 'Card' : 'Cash / UPI on Delivery',
      rxId: compliance.requiresRx ? activeRx.id : null,
      h1RegisterRef: compliance.hasScheduleH1
        ? 'UP-H1-REG-' + Math.floor(10000 + Math.random() * 89999)
        : null,
      status: compliance.requiresRx ? 'Pharmacist Verification Pending' : 'Verified & Packed',
      addressSummary: `${addr.line1}, ${addr.city}, ${addr.state} — ${addr.pincode}`
    };
    onOrderPlaced(orderObj);
    setPlacedOrder(orderObj);
  }

  return (
    <>
      <div className="breadcrumb-bar">
        <div className="container breadcrumb-trail">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onNavigate('/home')}>
            Home
          </button>
          <span>/</span>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onNavigate('/cart')}>
            Cart
          </button>
          <span>/</span>
          <strong>Checkout</strong>
        </div>
      </div>

      <section className="section page-enter">
        <div className="container">
          <div className="checkout-stepper">
            <div className={`step-pill ${step === 1 ? 'is-active' : step > 1 ? 'is-done' : ''}`}>
              1. UP Address
            </div>
            <div className={`step-pill ${step === 2 ? 'is-active' : step > 2 ? 'is-done' : ''}`}>
              2. Pharmacist Review
            </div>
            <div className={`step-pill ${step === 3 ? 'is-active' : ''}`}>
              3. Payment
            </div>
          </div>

          <div className="checkout-page-grid">
            <div>
              {step === 1 && (
                <div className="page-card">
                  <h1 style={{ margin: '0 0 1rem', fontSize: '1.25rem' }}>
                    Select UP Delivery Address
                  </h1>
                  <div style={{ display: 'grid', gap: '0.75rem', marginBottom: '0.85rem' }}>
                    {appState.addresses.map((a) => {
                      const isChecked = a.id === appState.selectedAddressId;
                      return (
                        <label
                          key={a.id}
                          style={{
                            display: 'flex',
                            gap: '0.75rem',
                            padding: '0.9rem',
                            border: `1.5px solid ${isChecked ? 'var(--color-primary)' : 'var(--color-border)'}`,
                            borderRadius: '10px',
                            cursor: 'pointer',
                            background: isChecked ? 'var(--color-primary-50)' : 'var(--color-surface)'
                          }}
                        >
                          <input
                            type="radio"
                            name="checkoutAddr"
                            value={a.id}
                            checked={isChecked}
                            onChange={() => onSelectAddress(a.id)}
                            style={{ marginTop: '0.2rem', accentColor: 'var(--color-primary)' }}
                          />
                          <div style={{ fontSize: '0.84rem' }}>
                            <strong>{a.label} — {a.fullName}</strong>
                            <div>
                              {a.line1}, {a.city}, {a.state} — <strong>{a.pincode}</strong>
                            </div>
                            <div style={{ color: 'var(--color-text-muted)' }}>
                              Phone: {a.phone} · ETA: {hub.deliveryEta}
                            </div>
                          </div>
                        </label>
                      );
                    })}
                  </div>

                  <div className="gmap-mini-preview" style={{ marginBottom: '1rem' }}>
                    <div className="gmap-frame-topbar">
                      <div className="gmap-frame-label">
                        <span className="gmap-pin-badge">3D + Map</span>
                        <strong>{selectedQuery}</strong>
                      </div>
                      <span className="badge badge-otc">{selDistBadge}</span>
                      <a
                        href={buildGoogleExternalUrl(selectedQuery)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost btn-sm"
                      >
                        Open ↗
                      </a>
                    </div>
                    <div className="gmap-3d-stage" style={{ height: '175px' }}>
                      <canvas
                        ref={canvas3dRef}
                        className="gmap-3d-canvas"
                        aria-label="3D Delivery Route Preview"
                      />
                      <div className="gmap-3d-hud-top">
                        <div className="gmap-3d-pill">
                          <span data-3d-live-status>3D Delivery Route</span>
                          <div className="gmap-3d-progress">
                            <div className="gmap-3d-progress-fill" data-3d-live-bar />
                          </div>
                        </div>
                      </div>
                    </div>
                    <iframe
                      className="gmap-iframe"
                      title="Selected delivery address on Google Maps"
                      src={buildGoogleEmbedUrl(selectedQuery)}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>

                  <details
                    style={{
                      background: 'var(--color-surface-alt)',
                      border: '1px solid var(--color-border)',
                      borderRadius: '10px',
                      padding: '0.9rem',
                      marginBottom: '1rem'
                    }}
                  >
                    <summary style={{ cursor: 'pointer', fontWeight: 700, fontSize: '0.86rem' }}>
                      + Add New Uttar Pradesh Address (with Google Map Pin)
                    </summary>
                    <form
                      style={{ marginTop: '0.9rem' }}
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!isValidUpPincode(newPin)) {
                          setAddrFormErr('Enter a valid UP pincode (20xxxx–28xxxx).');
                          return;
                        }
                        setAddrFormErr('');
                        onAddAddress({
                          id: 'addr-' + Date.now(),
                          label: newLabel.trim(),
                          fullName: newFullName.trim(),
                          phone: newPhone.trim(),
                          line1: newLine1.trim(),
                          city: newCity.trim(),
                          state: 'Uttar Pradesh',
                          pincode: newPin.trim()
                        });
                      }}
                    >
                      <div className="form-group" style={{ marginBottom: '0.75rem' }}>
                        <label className="form-label" htmlFor="addrMapSearchInput">
                          Search Area / Landmark / UP Pincode on Google Maps
                        </label>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                          <input
                            type="text"
                            id="addrMapSearchInput"
                            className="form-control"
                            style={{ flex: 1, minWidth: '200px' }}
                            placeholder="Type address or 6-digit UP pincode (e.g. Hazratganj Lucknow or 226001)"
                            value={addrSearchInput}
                            onChange={(e) => setAddrSearchInput(e.target.value)}
                            onKeyDown={(ev) => {
                              if (ev.key === 'Enter') {
                                ev.preventDefault();
                                runAddrLookup();
                              }
                            }}
                          />
                          <button type="button" className="btn btn-outline btn-sm" onClick={runAddrLookup}>
                            Locate &amp; Fill
                          </button>
                        </div>
                      </div>

                      <div className="form-grid-2">
                        <div className="form-group">
                          <label className="form-label" htmlFor="addrLabel">Label</label>
                          <input type="text" id="addrLabel" className="form-control" required value={newLabel} onChange={(e) => setNewLabel(e.target.value)} />
                        </div>
                        <div className="form-group">
                          <label className="form-label" htmlFor="addrFullName">Full Name</label>
                          <input type="text" id="addrFullName" className="form-control" required value={newFullName} onChange={(e) => setNewFullName(e.target.value)} />
                        </div>
                        <div className="form-group">
                          <label className="form-label" htmlFor="addrPhone">Mobile (10 digits)</label>
                          <input type="tel" id="addrPhone" className="form-control" required pattern="[6-9]\d{9}" placeholder="9839011224" value={newPhone} onChange={(e) => setNewPhone(e.target.value)} />
                        </div>
                        <div className="form-group">
                          <label className="form-label" htmlFor="addrPincode">UP Pincode (20–28xxxx)</label>
                          <input type="text" id="addrPincode" className="form-control" required placeholder="226010" value={newPin} onChange={(e) => setNewPin(e.target.value)} />
                        </div>
                        <div className="form-group">
                          <label className="form-label" htmlFor="addrCity">UP City</label>
                          <input type="text" id="addrCity" className="form-control" required value={newCity} onChange={(e) => setNewCity(e.target.value)} />
                        </div>
                        <div className="form-group">
                          <label className="form-label" htmlFor="addrLine1">Street / Sector</label>
                          <input type="text" id="addrLine1" className="form-control" required placeholder="Plot / House / Sector" value={newLine1} onChange={(e) => setNewLine1(e.target.value)} />
                        </div>
                      </div>

                      <div className="gmap-mini-preview" style={{ marginBottom: '0.75rem' }}>
                        <div className="gmap-frame-topbar">
                          <div className="gmap-frame-label">
                            <span className="gmap-pin-badge">New Pin</span>
                            <strong>{newMapPreviewQuery}</strong>
                          </div>
                        </div>
                        <iframe
                          className="gmap-iframe"
                          title="New address pin preview on Google Maps"
                          src={buildGoogleEmbedUrl(newMapPreviewQuery)}
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                        />
                      </div>

                      {addrFormErr && <div className="form-error" style={{ marginBottom: '0.5rem' }}>{addrFormErr}</div>}
                      <button type="submit" className="btn btn-primary btn-sm">Save Address</button>
                    </form>
                  </details>

                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button type="button" className="btn btn-primary btn-lg" onClick={() => setStep(2)}>
                      Continue to Pharmacist Review →
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="page-card">
                  <h1 style={{ margin: '0 0 1rem', fontSize: '1.25rem' }}>
                    UPPC Pharmacist &amp; Schedule Review
                  </h1>
                  {compliance.requiresRx ? (
                    <div style={{ background: 'var(--color-accent-light)', border: '1px solid #99f6e4', borderRadius: '10px', padding: '0.9rem', fontSize: '0.84rem', marginBottom: '1rem' }}>
                      <strong>✓ Attached Prescription:</strong> Patient {activeRx.patientName} ·{' '}
                      {activeRx.doctorName} ({activeRx.rmpRegNo})
                      <br />
                      Reviewing Pharmacist: <strong>{hub.pharmacistName} ({hub.uppcRegNo})</strong>
                    </div>
                  ) : (
                    <div style={{ background: 'var(--color-primary-50)', border: '1px solid #cce3f2', borderRadius: '10px', padding: '0.9rem', fontSize: '0.84rem', marginBottom: '1rem' }}>
                      <strong>✓ Batch &amp; Expiry Check:</strong> Verified by {hub.pharmacistName} ({hub.uppcRegNo}).
                    </div>
                  )}

                  {compliance.hasScheduleH1 && (
                    <div className="h1-inline-warning" style={{ marginBottom: '1rem' }}>
                      <strong>Schedule H1 Compliance:</strong> {compliance.h1Items.join(', ')} will be
                      logged in our 3-year statutory register.
                    </div>
                  )}

                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <button type="button" className="btn btn-outline" onClick={() => setStep(1)}>
                      ← Back
                    </button>
                    <button type="button" className="btn btn-primary btn-lg" onClick={() => setStep(3)}>
                      Continue to Payment →
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="page-card">
                  <h1 style={{ margin: '0 0 1rem', fontSize: '1.25rem' }}>Choose Payment Method</h1>
                  <div style={{ display: 'grid', gap: '0.75rem', marginBottom: '1rem' }}>
                    {[
                      { id: 'upi', title: 'UPI (GPay / PhonePe / Paytm / BHIM)' },
                      { id: 'card', title: 'Credit / Debit Card (RuPay / Visa / Mastercard)' },
                      { id: 'cod', title: 'Cash / UPI on Delivery' }
                    ].map((pm) => (
                      <label
                        key={pm.id}
                        style={{
                          display: 'flex',
                          gap: '0.65rem',
                          padding: '0.85rem',
                          border: `1.5px solid ${selectedPayment === pm.id ? 'var(--color-primary)' : 'var(--color-border)'}`,
                          borderRadius: '10px',
                          cursor: 'pointer'
                        }}
                      >
                        <input
                          type="radio"
                          name="payMethod"
                          value={pm.id}
                          checked={selectedPayment === pm.id}
                          onChange={() => setSelectedPayment(pm.id)}
                        />
                        <div><strong>{pm.title}</strong></div>
                      </label>
                    ))}
                  </div>

                  <div style={{ background: 'var(--color-surface-alt)', border: '1px solid var(--color-border)', borderRadius: '10px', padding: '1rem', marginBottom: '1rem' }}>
                    {selectedPayment === 'upi' ? (
                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem' }}>
                        <div>
                          <DeterministicQrSvg
                            seedText={`upi://pay?pa=arogyaeasy.up@icici&am=${totals.grandTotal}`}
                            size={96}
                          />
                        </div>
                        <div style={{ flex: 1, minWidth: '190px' }}>
                          <label className="form-label" htmlFor="upiIdInput">UPI ID</label>
                          <input
                            type="text"
                            id="upiIdInput"
                            className="form-control"
                            placeholder="yourname@bank"
                            value={upiId}
                            onChange={(e) => setUpiId(e.target.value)}
                          />
                        </div>
                      </div>
                    ) : selectedPayment === 'card' ? (
                      <div className="form-grid-2">
                        <div className="form-group" style={{ gridColumn: '1/-1', marginBottom: '0.4rem' }}>
                          <label className="form-label" htmlFor="cardNoInput">Card Number</label>
                          <input
                            type="text"
                            id="cardNoInput"
                            className="form-control"
                            maxLength={19}
                            placeholder="XXXX XXXX XXXX XXXX"
                            value={cardNo}
                            onChange={(e) => setCardNo(e.target.value)}
                          />
                        </div>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                          <label className="form-label" htmlFor="cardExpInput">Expiry (MM/YY)</label>
                          <input
                            type="text"
                            id="cardExpInput"
                            className="form-control"
                            maxLength={5}
                            placeholder="08/29"
                            value={cardExp}
                            onChange={(e) => setCardExp(e.target.value)}
                          />
                        </div>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                          <label className="form-label" htmlFor="cardCvvInput">CVV</label>
                          <input
                            type="password"
                            id="cardCvvInput"
                            className="form-control"
                            maxLength={3}
                            placeholder="•••"
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value)}
                          />
                        </div>
                      </div>
                    ) : (
                      <div style={{ fontSize: '0.86rem' }}>
                        Pay <strong>{formatInr(totals.grandTotal)}</strong> on doorstep delivery.
                      </div>
                    )}
                  </div>

                  {payErr && <div className="form-error" style={{ marginBottom: '0.5rem' }}>{payErr}</div>}

                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem' }}>
                    <button type="button" className="btn btn-outline" onClick={() => setStep(2)}>
                      ← Back
                    </button>
                    <button type="button" className="btn btn-accent btn-lg" onClick={handlePlaceOrder}>
                      Place Order · {formatInr(totals.grandTotal)}
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="page-card">
              <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.05rem' }}>Order Summary</h2>
              <div style={{ display: 'grid', gap: '0.45rem', fontSize: '0.82rem', marginBottom: '0.85rem' }}>
                {totals.detailedItems.map((i) => (
                  <div key={i.id} style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <span>{i.name} × {i.qty}</span>
                    <strong>{formatInr(i.price * i.qty)}</strong>
                  </div>
                ))}
              </div>
              <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '0.65rem', display: 'grid', gap: '0.35rem', fontSize: '0.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Delivery &amp; Cold-Chain</span>
                  <span>{totals.deliveryFee === 0 ? 'FREE' : formatInr(totals.deliveryFee)}</span>
                </div>
                {totals.promoDiscount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-accent-dark)' }}>
                    <span>Promo</span>
                    <span>−{formatInr(totals.promoDiscount)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.08rem', fontWeight: 700 }}>
                  <span>Total</span>
                  <span>{formatInr(totals.grandTotal)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
