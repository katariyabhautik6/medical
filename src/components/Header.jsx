import React, { useState, useEffect, useRef } from 'react';
import { LAB_PACKAGES, PRODUCTS } from '../data/pharmacyData';
import { formatInr } from '../utils/compliance.jsx';

export default function Header({
  activeRoute,
  onNavigate,
  hub,
  activeLocation,
  user,
  cartCount,
  theme,
  onToggleTheme,
  searchQuery,
  onSearchQueryChange
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const searchWrapRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      setIsScrolled(y > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('click', handleOutside);
    return () => document.removeEventListener('click', handleOutside);
  }, []);

  const q = searchQuery.trim().toLowerCase();
  const prodMatches = q
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.salt.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q)
      )
        .slice(0, 5)
        .map((p) => ({ ...p, kind: 'product' }))
    : [];

  const labMatches = q
    ? LAB_PACKAGES.filter(
        (l) => l.name.toLowerCase().includes(q) || l.testsCount.toLowerCase().includes(q)
      )
        .slice(0, 2)
        .map((l) => ({
          ...l,
          kind: 'lab',
          salt: 'Lab Checkup',
          packSize: l.reportTime,
          schedule: 'OTC'
        }))
    : [];

  const matches = [...prodMatches, ...labMatches];
  const locText = (activeLocation && activeLocation.label) || `${hub.city} · ${hub.pincode}`;
  const isDark = theme === 'dark';

  const topNavItems = [
    { route: '/home', label: 'Home' },
    { route: '/medicines', label: 'Medicines', icon: 'https://assets.pharmeasy.in/apothecary/images/ic_order_med.svg' },
    { route: '/category/all', label: 'Shop by Categories', icon: 'https://assets.pharmeasy.in/apothecary/images/ic_healthcare_products.svg' },
    { route: '/lab-tests', label: 'Lab Tests', icon: 'https://assets.pharmeasy.in/apothecary/images/ic_labtest.svg' },
    { route: '/consult', label: 'Doctor Consult', icon: 'https://assets.pharmeasy.in/web-assets/images/icon_stethoscope.webp' },
    { route: '/delivery', label: 'Express Delivery' },
    { route: '/upload-rx', label: 'Upload Rx', icon: 'https://assets.pharmeasy.in/web-assets/images/icon_upload_prescription.webp?dim=192x192&q=95' },
    { route: '/compliance', label: 'UP Licence' }
  ];

  return (
    <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
      <div className="container header-main">
        <a
          href="#/home"
          className="brand-logo"
          aria-label="ArogyaEasy Home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/home');
          }}
        >
          <div className="brand-mark" aria-hidden="true">Rx+</div>
          <div className="brand-text-wrap">
            <span className="brand-name">Arogya<span>Easy</span></span>
            <span className="brand-sub">Take it easy · UP Pharmacy</span>
          </div>
        </a>

        <div className="header-divider" aria-hidden="true" />

        <button
          type="button"
          className="location-btn"
          id="locationSelectorBtn"
          aria-label="Select Uttar Pradesh delivery pincode"
          onClick={() => onNavigate('/delivery')}
        >
          <svg
            className="ui-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          <div className="location-meta">
            <span className="location-label">Delivery to</span>
            <span className="location-value" id="activeLocationLabel">{locText} ▾</span>
          </div>
        </button>

        <div className="header-search-wrap" role="search" ref={searchWrapRef}>
          <form
            className="search-box"
            id="headerSearchForm"
            autoComplete="off"
            onSubmit={(e) => {
              e.preventDefault();
              setDropdownOpen(false);
              onNavigate('/category/all');
            }}
          >
            <svg
              className="ui-icon ui-icon-sm"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <label htmlFor="searchInput" className="sr-only">
              Search medicines, healthcare, or lab tests
            </label>
            <input
              type="search"
              id="searchInput"
              className="search-input"
              placeholder="Search medicines, health devices..."
              aria-autocomplete="list"
              aria-controls="searchDropdown"
              value={searchQuery}
              onChange={(e) => {
                const v = e.target.value;
                onSearchQueryChange(v);
                setDropdownOpen(Boolean(v.trim()));
              }}
              onFocus={() => {
                if (q) setDropdownOpen(true);
              }}
            />
            <button
              type="button"
              id="searchClearBtn"
              className={`search-clear-btn${searchQuery ? ' is-visible' : ''}`}
              aria-label="Clear search"
              onClick={() => {
                onSearchQueryChange('');
                setDropdownOpen(false);
              }}
            >
              ✕
            </button>
            <button type="submit" className="search-submit-btn">Search</button>
          </form>

          <div
            id="searchDropdown"
            className={`search-dropdown${dropdownOpen && q ? ' is-open' : ''}`}
            role="listbox"
            aria-label="Search suggestions"
          >
            {dropdownOpen && q && (
              matches.length === 0 ? (
                <div style={{ padding: '0.85rem 1rem', fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                  No items matching "{searchQuery.trim()}"
                </div>
              ) : (
                matches.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className="search-result-item"
                    onClick={() => {
                      setDropdownOpen(false);
                      onNavigate(m.kind === 'lab' ? '/lab-tests' : `/product/${m.id}`);
                    }}
                  >
                    <img src={m.image} alt="" className="search-result-thumb" />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-text)' }}>
                        {m.name}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                        {m.salt} · {m.packSize}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>{formatInr(m.price)}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                        {m.kind === 'lab' ? 'Lab Test' : m.schedule === 'OTC' ? 'OTC' : `Sch. ${m.schedule}`}
                      </div>
                    </div>
                  </button>
                ))
              )
            )}
          </div>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="icon-action-btn theme-toggle-btn"
            id="themeToggleBtn"
            aria-label={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            aria-pressed={isDark}
            onClick={onToggleTheme}
          >
            <svg
              id="themeToggleIcon"
              className="ui-icon ui-icon-sm"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {isDark ? (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                </>
              ) : (
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              )}
            </svg>
            <span id="themeToggleLabel">{isDark ? 'Light' : 'Dark'}</span>
          </button>

          <button
            type="button"
            className="icon-action-btn"
            id="accountBtn"
            onClick={() => onNavigate('/account')}
          >
            <svg
              className="ui-icon ui-icon-sm"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20a8 8 0 0 1 16 0" />
            </svg>
            <span id="accountBtnLabel">
              {user && user.isSignedIn ? `Hi, ${user.name.split(' ')[0]}` : 'Hello, Log in'}
            </span>
          </button>

          <button
            type="button"
            className="icon-action-btn"
            onClick={() => onNavigate('/offers')}
          >
            <svg
              className="ui-icon ui-icon-sm"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="9" cy="9" r="2" />
              <circle cx="15" cy="15" r="2" />
              <path d="M16 8 8 16" />
              <circle cx="12" cy="12" r="9" />
            </svg>
            <span>Offers</span>
          </button>

          <button
            type="button"
            className="icon-action-btn"
            id="cartBtn"
            aria-label="Open Cart Page"
            onClick={() => onNavigate('/cart')}
          >
            <svg
              className="ui-icon ui-icon-sm"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="18" cy="20" r="1.5" />
              <path d="M2 3h3l2.4 12.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H6" />
            </svg>
            <span>Cart</span>
            <span
              className={`cart-count-badge${cartCount === 0 ? ' is-empty' : ''}`}
              id="cartCountBadge"
            >
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      <nav className="category-nav" aria-label="Primary sections">
        <div className="container category-nav-list" id="topCategoryNav">
          {topNavItems.map((item) => {
            const isMatch =
              item.route === activeRoute ||
              (item.route === '/category/all' && activeRoute.startsWith('/category/'));
            return (
              <button
                key={item.route}
                type="button"
                className={`cat-nav-chip${isMatch ? ' is-active' : ''}`}
                onClick={() => onNavigate(item.route)}
              >
                {item.icon && <img src={item.icon} alt="" />}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
