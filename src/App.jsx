import React, { useState, useEffect, useCallback } from 'react';
import { UP_HUBS, CATEGORIES, LAB_PACKAGES, PRODUCTS } from './data/pharmacyData';
import { loadState, saveState } from './utils/storage';
import { animateFlyToCart } from './utils/motion';
import { useScrollReveal } from './hooks/useScrollReveal';
import Header from './components/Header';
import Footer from './components/Footer';
import ToastRegion from './components/ToastRegion';
import HomePage from './pages/HomePage';
import MedicinesPage from './pages/MedicinesPage';
import CategoryPage from './pages/CategoryPage';
import ProductDetailPage from './pages/ProductDetailPage';
import LabTestsPage from './pages/LabTestsPage';
import ConsultPage from './pages/ConsultPage';
import OffersPage from './pages/OffersPage';
import DeliveryPage from './pages/DeliveryPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import UploadRxPage from './pages/UploadRxPage';
import CompliancePage from './pages/CompliancePage';
import AccountPage from './pages/AccountPage';

function parseHashRoute() {
  const raw = (window.location.hash || '#/home').replace(/^#/, '');
  return raw.startsWith('/') ? raw : '/' + raw;
}

export default function App() {
  const [appState, setAppState] = useState(() => loadState());
  const [route, setRoute] = useState(() => parseHashRoute());
  const [toasts, setToasts] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    schedules: [],
    maxPrice: 3000,
    coldChainOnly: false,
    dpcoOnly: false,
    minDiscount: false,
    sort: 'featured'
  });

  const activeHub = UP_HUBS.find((h) => h.id === appState.hubId) || UP_HUBS[0];

  const updateAppState = useCallback((updater) => {
    setAppState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveState(next);
      return next;
    });
  }, []);

  const showToast = useCallback((message, type) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type, fading: false }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, fading: true } : t)));
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 200);
    }, 2500);
  }, []);

  const navigate = useCallback((nextRoute) => {
    const normalized = nextRoute.startsWith('/') ? nextRoute : '/' + nextRoute;
    const targetHash = '#' + normalized;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRoute(normalized);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    if (!window.location.hash) {
      window.location.hash = '#/home';
    }
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const isDark = (appState.theme || 'light') === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }, [appState.theme]);

  useEffect(() => {
    if (route === '/' || route === '/home') {
      document.title = 'ArogyaEasy — Online Pharmacy & Healthcare Store (UP)';
    } else if (route === '/medicines') {
      document.title = 'Order Medicines Online — ArogyaEasy';
    } else if (route.startsWith('/category/')) {
      const catId = route.replace('/category/', '') || 'all';
      const catObj = CATEGORIES.find((c) => c.id === catId) || CATEGORIES[0];
      document.title = `${catObj.label} — ArogyaEasy`;
    } else if (route.startsWith('/product/')) {
      const prodId = route.replace('/product/', '');
      const prod = PRODUCTS.find((p) => p.id === prodId);
      document.title = `${prod ? prod.name : 'Product'} — ArogyaEasy`;
    } else if (route === '/lab-tests') {
      document.title = 'Lab Tests & Health Checkups — ArogyaEasy';
    } else if (route === '/consult') {
      document.title = 'Doctor Consultation — ArogyaEasy';
    } else if (route === '/offers') {
      document.title = 'Offers & Coupon Codes — ArogyaEasy';
    } else if (route === '/delivery' || route === '/locations') {
      document.title = 'Express Delivery & Order Tracking — ArogyaEasy';
    } else if (route === '/cart') {
      document.title = 'Shopping Cart — ArogyaEasy';
    } else if (route === '/checkout') {
      document.title = 'Secure Checkout — ArogyaEasy';
    } else if (route === '/upload-rx') {
      document.title = 'Upload Prescription (Rx) — ArogyaEasy';
    } else if (route === '/compliance') {
      document.title = 'UP FSDA Licence & QR — ArogyaEasy';
    } else if (route === '/account') {
      document.title = 'My Account & Orders — ArogyaEasy';
    }
  }, [route]);

  useScrollReveal(`${route}|${filters.search}|${filters.sort}|${filters.maxPrice}|${filters.schedules.join(',')}`);

  function handleAddToCart(itemId, explicitQty, triggerEl, isDeltaInc = false, metaSlot) {
    const prod = PRODUCTS.find((p) => p.id === itemId);
    const lab = LAB_PACKAGES.find((l) => l.id === itemId);
    const item = prod || lab;
    if (!item || (prod && prod.schedule === 'X')) {
      showToast('Schedule X medicines are restricted to Form 20F counters.', 'warning');
      return;
    }
    if (triggerEl) {
      animateFlyToCart(triggerEl);
    }
    updateAppState((prev) => {
      const nextCart = prev.cart.map((c) => ({ ...c }));
      const existing = nextCart.find((c) => c.id === itemId);
      if (existing) {
        existing.qty =
          typeof explicitQty === 'number'
            ? explicitQty
            : Math.min(20, existing.qty + 1);
        if (metaSlot) existing.metaSlot = metaSlot;
      } else {
        nextCart.push({
          id: itemId,
          qty: typeof explicitQty === 'number' ? explicitQty : 1,
          metaSlot: metaSlot || ''
        });
      }
      return { ...prev, cart: nextCart };
    });
    if (!isDeltaInc) {
      showToast(`${item.name} added to cart.`);
    }
  }

  function handleUpdateQty(itemId, delta) {
    updateAppState((prev) => {
      const nextCart = [];
      for (const c of prev.cart) {
        if (c.id === itemId) {
          const nextQ = c.qty + delta;
          if (nextQ > 0) nextCart.push({ ...c, qty: nextQ });
        } else {
          nextCart.push(c);
        }
      }
      return { ...prev, cart: nextCart };
    });
  }

  function handleRemoveFromCart(itemId) {
    updateAppState((prev) => ({
      ...prev,
      cart: prev.cart.filter((c) => c.id !== itemId)
    }));
  }

  function handleApplyCoupon(code) {
    const c = String(code || '').trim().toUpperCase();
    if (!c) {
      showToast('Promo code removed.');
    } else if (['CARE15', 'UPCARE10', 'CHRONIC15', 'FREEDEL'].includes(c)) {
      showToast(`Coupon ${c} applied!`);
    } else {
      showToast('Invalid promo code. Check Offers page for valid codes.', 'warning');
      return;
    }
    updateAppState((prev) => ({ ...prev, appliedCoupon: c }));
  }

  function handleLocationResolved(resolved, customToastMsg) {
    if (!resolved) return;
    updateAppState((prev) => {
      const hubForLabel = UP_HUBS.find((h) => h.id === (resolved.hubId || prev.hubId)) || UP_HUBS[0];
      return {
        ...prev,
        hubId: resolved.serviceable && resolved.hubId ? resolved.hubId : prev.hubId,
        activeLocation: {
          query: resolved.query || resolved.displayName || '',
          label:
            resolved.shortLabel ||
            (resolved.city
              ? `${resolved.city}${resolved.pincode ? ' · ' + resolved.pincode : ''}`
              : hubForLabel.city),
          city: resolved.city || hubForLabel.city,
          area: resolved.area || '',
          pincode: resolved.pincode || hubForLabel.pincode,
          state: resolved.state || 'Uttar Pradesh',
          serviceable: Boolean(resolved.serviceable)
        }
      };
    });
    if (customToastMsg) showToast(customToastMsg);
  }

  const cartCount = appState.cart.reduce((s, i) => s + i.qty, 0);

  function renderActivePage() {
    if (route === '/' || route === '/home') {
      return (
        <HomePage
          hub={activeHub}
          cart={appState.cart}
          activeLocation={appState.activeLocation}
          savedAddresses={appState.addresses}
          onNavigate={navigate}
          onAddToCart={handleAddToCart}
          onUpdateQty={handleUpdateQty}
          onHeroSearch={(q) => {
            setFilters((f) => ({ ...f, search: q }));
            navigate('/category/all');
          }}
          onLocationResolved={handleLocationResolved}
        />
      );
    }

    if (route === '/medicines') {
      return (
        <MedicinesPage
          hub={activeHub}
          cart={appState.cart}
          onNavigate={navigate}
          onAddToCart={handleAddToCart}
          onUpdateQty={handleUpdateQty}
        />
      );
    }

    if (route.startsWith('/category/')) {
      const catId = route.replace('/category/', '') || 'all';
      return (
        <CategoryPage
          catId={catId}
          hub={activeHub}
          filters={filters}
          setFilters={setFilters}
          onResetFilters={(targetCat) => {
            setFilters({
              search: '',
              schedules: [],
              maxPrice: 3000,
              coldChainOnly: false,
              dpcoOnly: false,
              minDiscount: false,
              sort: 'featured'
            });
            navigate(`/category/${targetCat}`);
          }}
          cart={appState.cart}
          onNavigate={navigate}
          onAddToCart={handleAddToCart}
          onUpdateQty={handleUpdateQty}
        />
      );
    }

    if (route.startsWith('/product/')) {
      const prodId = route.replace('/product/', '');
      return (
        <ProductDetailPage
          prodId={prodId}
          hub={activeHub}
          cart={appState.cart}
          wishlist={appState.wishlist}
          onNavigate={navigate}
          onAddToCart={handleAddToCart}
          onUpdateQty={handleUpdateQty}
          onToggleWishlist={(id) => {
            const exists = (appState.wishlist || []).includes(id);
            updateAppState((prev) => ({
              ...prev,
              wishlist: exists
                ? (prev.wishlist || []).filter((x) => x !== id)
                : [...(prev.wishlist || []), id]
            }));
            showToast(exists ? 'Removed from saved items.' : 'Saved to wishlist.');
          }}
          showToast={showToast}
        />
      );
    }

    if (route === '/lab-tests') {
      return (
        <LabTestsPage
          hub={activeHub}
          cart={appState.cart}
          onNavigate={navigate}
          onAddToCart={handleAddToCart}
        />
      );
    }

    if (route === '/consult') {
      return (
        <ConsultPage
          consultations={appState.consultations}
          onNavigate={navigate}
          onBookConsult={(doc, slot, note) => {
            updateAppState((prev) => ({
              ...prev,
              consultations: [
                {
                  id: 'con-' + Date.now(),
                  doctorName: doc.name,
                  reg: doc.reg,
                  slot,
                  note
                },
                ...(prev.consultations || [])
              ]
            }));
            showToast(`Video consultation booked with ${doc.name} (${slot}).`);
          }}
        />
      );
    }

    if (route === '/offers') {
      return (
        <OffersPage
          appliedCoupon={appState.appliedCoupon}
          onNavigate={navigate}
          onUseOffer={(code) => {
            updateAppState((prev) => ({ ...prev, appliedCoupon: code }));
            showToast(`Offer ${code} applied!`);
            navigate('/cart');
          }}
        />
      );
    }

    if (route === '/delivery' || route === '/locations') {
      return (
        <DeliveryPage
          hub={activeHub}
          appState={appState}
          onNavigate={navigate}
          onLocationResolved={handleLocationResolved}
          onPickHub={(pickedId) => {
            const h = UP_HUBS.find((x) => x.id === pickedId) || UP_HUBS[0];
            updateAppState((prev) => ({
              ...prev,
              hubId: pickedId,
              activeLocation: {
                query: `${h.area}, ${h.city} ${h.pincode}`,
                label: `${h.city} · ${h.pincode}`,
                city: h.city,
                area: h.area,
                pincode: h.pincode,
                state: 'Uttar Pradesh',
                serviceable: true
              }
            }));
            showToast(`Active hub & Google Map updated to ${h.city} (${h.pincode}).`);
          }}
        />
      );
    }

    if (route === '/cart') {
      return (
        <CartPage
          appState={appState}
          hub={activeHub}
          onNavigate={navigate}
          onAddToCart={handleAddToCart}
          onUpdateQty={handleUpdateQty}
          onRemoveFromCart={handleRemoveFromCart}
          onApplyCoupon={handleApplyCoupon}
          onClearCart={() => {
            updateAppState((prev) => ({ ...prev, cart: [], appliedCoupon: '' }));
            showToast('Cart cleared.');
          }}
          onSaveForLater={(itemId) => {
            updateAppState((prev) => ({
              ...prev,
              cart: prev.cart.filter((c) => c.id !== itemId),
              savedForLater: prev.savedForLater.includes(itemId)
                ? prev.savedForLater
                : [...prev.savedForLater, itemId]
            }));
            showToast('Moved to Saved for Later.');
          }}
          onMoveSavedToCart={(itemId) => {
            updateAppState((prev) => ({
              ...prev,
              savedForLater: prev.savedForLater.filter((id) => id !== itemId)
            }));
            handleAddToCart(itemId, 1);
          }}
          onDetachRx={() => {
            updateAppState((prev) => ({ ...prev, activeRxId: null }));
            showToast('Prescription detached from cart.', 'warning');
          }}
        />
      );
    }

    if (route === '/checkout') {
      return (
        <CheckoutPage
          appState={appState}
          hub={activeHub}
          onNavigate={navigate}
          onSelectAddress={(addrId) => {
            updateAppState((prev) => ({ ...prev, selectedAddressId: addrId }));
          }}
          onAddAddress={(newAddr) => {
            updateAppState((prev) => ({
              ...prev,
              addresses: [newAddr, ...prev.addresses],
              selectedAddressId: newAddr.id
            }));
            showToast('UP delivery address saved.');
          }}
          onOrderPlaced={(orderObj) => {
            updateAppState((prev) => {
              const nextRx = orderObj.rxId
                ? prev.prescriptions.map((r) =>
                    r.id === orderObj.rxId
                      ? { ...r, usedInOrderId: orderObj.id, status: 'Verified & Dispensed (Single-Use Complete)' }
                      : r
                  )
                : prev.prescriptions;
              return {
                ...prev,
                orders: [orderObj, ...prev.orders],
                prescriptions: nextRx,
                cart: [],
                appliedCoupon: '',
                activeRxId: null
              };
            });
          }}
        />
      );
    }

    if (route === '/upload-rx') {
      return (
        <UploadRxPage
          appState={appState}
          onNavigate={navigate}
          onAttached={(rxId, newRx) => {
            updateAppState((prev) => ({
              ...prev,
              prescriptions: newRx ? [newRx, ...prev.prescriptions] : prev.prescriptions,
              activeRxId: rxId
            }));
            showToast('Prescription attached to your cart.');
            navigate('/cart');
          }}
        />
      );
    }

    if (route === '/compliance') {
      return <CompliancePage hub={activeHub} onNavigate={navigate} />;
    }

    if (route === '/account') {
      return (
        <AccountPage
          appState={appState}
          hub={activeHub}
          onNavigate={navigate}
          onAuthSubmit={({ mode, name, phone, email }) => {
            updateAppState((prev) => ({
              ...prev,
              user: {
                ...prev.user,
                isSignedIn: true,
                name: mode === 'signup' && name ? name : prev.user.name,
                phone: mode === 'signup' && phone ? phone : prev.user.phone,
                email: email || prev.user.email
              }
            }));
            showToast(`Welcome, ${mode === 'signup' && name ? name : appState.user.name}!`);
          }}
          onSignOut={() => {
            updateAppState((prev) => ({
              ...prev,
              user: { ...prev.user, isSignedIn: false }
            }));
            showToast('Signed out.');
          }}
          onUpdateProfile={(name, phone) => {
            updateAppState((prev) => ({
              ...prev,
              user: { ...prev.user, name, phone }
            }));
            showToast('Profile saved.');
          }}
          onReorder={(ord) => {
            ord.items.forEach((i) => handleAddToCart(i.id, i.qty));
            navigate('/cart');
          }}
          onCancelOrder={(ordId) => {
            updateAppState((prev) => ({
              ...prev,
              orders: prev.orders.map((o) =>
                o.id === ordId ? { ...o, status: 'Cancelled' } : o
              )
            }));
            showToast(`Order ${ordId} cancelled.`);
          }}
          onAddToCart={handleAddToCart}
          onUpdateQty={handleUpdateQty}
        />
      );
    }

    return (
      <HomePage
        hub={activeHub}
        cart={appState.cart}
        activeLocation={appState.activeLocation}
        savedAddresses={appState.addresses}
        onNavigate={navigate}
        onAddToCart={handleAddToCart}
        onUpdateQty={handleUpdateQty}
        onHeroSearch={(q) => {
          setFilters((f) => ({ ...f, search: q }));
          navigate('/category/all');
        }}
        onLocationResolved={handleLocationResolved}
      />
    );
  }

  return (
    <>
      <Header
        activeRoute={route}
        onNavigate={navigate}
        hub={activeHub}
        activeLocation={appState.activeLocation}
        user={appState.user}
        cartCount={cartCount}
        theme={appState.theme || 'light'}
        onToggleTheme={() => {
          const next = (appState.theme || 'light') === 'dark' ? 'light' : 'dark';
          updateAppState((prev) => ({ ...prev, theme: next }));
          showToast(next === 'dark' ? 'Dark Theme enabled.' : 'Light Theme enabled.');
        }}
        searchQuery={filters.search}
        onSearchQueryChange={(val) => {
          setFilters((f) => ({ ...f, search: val.trim() }));
        }}
      />

      <main id="pageRoot">{renderActivePage()}</main>

      <Footer hub={activeHub} onNavigate={navigate} />

      <ToastRegion toasts={toasts} />
    </>
  );
}
