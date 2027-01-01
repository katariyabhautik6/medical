import React, { useState, useEffect, useRef } from 'react';
import {
  UP_PRESETS,
  computeRouteMetrics,
  buildGoogleEmbedUrl,
  buildGoogleExternalUrl,
  buildGoogleDirectionsUrl,
  resolveLocation,
  getSuggestions,
  create3dDeliveryScene,
  isUpPincode
} from '../utils/maps';

export default function MapLocatorWidget({
  idPrefix = 'gmap',
  initialQuery,
  initialHub,
  savedAddresses = [],
  submitLabel = 'Locate & 3D Route',
  headerContent = null,
  onLocationResolved
}) {
  const startQuery = initialQuery || 'Gomti Nagar, Lucknow 226010';
  const [inputVal, setInputVal] = useState(startQuery);
  const [viewMode, setViewMode] = useState('split');
  const [mapFrameVisible, setMapFrameVisible] = useState(idPrefix !== 'homeMap');
  const [suggestions, setSuggestions] = useState([]);
  const [suggestOpen, setSuggestOpen] = useState(false);
  const [gpsLoading, setGpsLoading] = useState(false);

  const initialMetrics = computeRouteMetrics(null, null, (initialHub && initialHub.id) || 'lko');
  const [mapState, setMapState] = useState({
    mapQuery: startQuery,
    displayTitle: startQuery,
    hub: initialHub || initialMetrics.hub,
    roadKm: initialMetrics.roadKm,
    etaText: initialMetrics.etaText
  });
  const [statusState, setStatusState] = useState({ type: 'loading', rawQuery: startQuery, resolved: null });

  const shellRef = useRef(null);
  const inputRef = useRef(null);
  const canvasRef = useRef(null);
  const scene3dRef = useRef(null);
  const suggestTimerRef = useRef(null);

  useEffect(() => {
    setInputVal(startQuery);
  }, [startQuery]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctrl = create3dDeliveryScene(canvas, {
      hubCity: (initialHub && initialHub.city) || initialMetrics.hub.city,
      homeLabel: startQuery || 'Your Home',
      roadKm: initialMetrics.roadKm,
      etaText: initialMetrics.etaText
    });
    scene3dRef.current = ctrl;
    return () => {
      ctrl.destroy();
      scene3dRef.current = null;
    };
  }, []);

  useEffect(() => {
    const handleOutside = (ev) => {
      if (shellRef.current && !shellRef.current.contains(ev.target)) {
        setSuggestOpen(false);
      }
    };
    document.addEventListener('click', handleOutside);
    return () => document.removeEventListener('click', handleOutside);
  }, []);

  useEffect(() => {
    if (mapFrameVisible || typeof IntersectionObserver === 'undefined') {
      setMapFrameVisible(true);
      return;
    }
    const target = shellRef.current;
    if (!target) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setMapFrameVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '250px 0px 250px 0px' }
    );
    io.observe(target);
    return () => io.disconnect();
  }, [mapFrameVisible]);

  async function executeSearch(queryText, skipCommit) {
    const clean = String(queryText || '').trim();
    if (!clean) {
      setStatusState({ type: 'empty', rawQuery: '', resolved: null });
      return;
    }
    setSuggestOpen(false);
    setStatusState({ type: 'loading', rawQuery: clean, resolved: null });

    const resolved = await resolveLocation(clean);
    const hubObj = resolved.hub || initialHub || initialMetrics.hub;

    setMapState({
      mapQuery: resolved.mapQuery || clean,
      displayTitle: resolved.shortLabel || clean,
      hub: hubObj,
      roadKm: resolved.roadKm,
      etaText: resolved.etaText
    });

    if (scene3dRef.current) {
      scene3dRef.current.setRoute({
        hubCity: hubObj.city || 'Lucknow',
        homeLabel: resolved.shortLabel || clean,
        roadKm: resolved.roadKm || 4.2,
        etaText: resolved.etaText || '18 mins',
        serviceable: resolved.serviceable
      });
    }

    setStatusState({ type: 'ready', rawQuery: clean, resolved });

    if (!skipCommit && typeof onLocationResolved === 'function') {
      onLocationResolved(resolved);
    }
  }

  useEffect(() => {
    if (startQuery) {
      executeSearch(startQuery, true);
    }
  }, [initialHub?.id]);

  function handleInputChange(e) {
    const val = e.target.value;
    setInputVal(val);
    clearTimeout(suggestTimerRef.current);
    const trimmed = val.trim();
    suggestTimerRef.current = setTimeout(async () => {
      const list = await getSuggestions(trimmed, savedAddresses);
      if (!list.length || document.activeElement !== inputRef.current) {
        setSuggestOpen(false);
        return;
      }
      setSuggestions(list);
      setSuggestOpen(true);
    }, 220);
  }

  function handleUseGps() {
    if (!navigator.geolocation) {
      setStatusState({ type: 'gps-unsupported', rawQuery: '', resolved: null });
      return;
    }
    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGpsLoading(false);
        const coords = `${pos.coords.latitude.toFixed(6)},${pos.coords.longitude.toFixed(6)}`;
        setInputVal(coords);
        executeSearch(coords, false);
      },
      () => {
        setGpsLoading(false);
        setStatusState({ type: 'gps-denied', rawQuery: '', resolved: null });
      },
      { timeout: 6000 }
    );
  }

  const embedUrl = buildGoogleEmbedUrl(mapState.mapQuery);
  const externalUrl = buildGoogleExternalUrl(mapState.mapQuery);
  const directionsUrl = buildGoogleDirectionsUrl(mapState.hub.address, mapState.mapQuery);

  function renderStatusBox() {
    if (statusState.type === 'empty') {
      return (
        <div className="gmap-status-card is-warn">
          <strong>Enter an address or 6-digit pincode to locate on Google Maps &amp; 3D Route.</strong>
        </div>
      );
    }
    if (statusState.type === 'gps-unsupported') {
      return (
        <div className="gmap-status-card is-warn">
          <strong>GPS geolocation is not supported in this browser.</strong>
        </div>
      );
    }
    if (statusState.type === 'gps-denied') {
      return (
        <div className="gmap-status-card is-warn">
          <strong>Location permission denied. Type your UP address or pincode instead.</strong>
        </div>
      );
    }
    if (statusState.type === 'loading' || !statusState.resolved) {
      return (
        <div className="gmap-status-card">
          <span>Measuring distance from Medical Hub &amp; loading 3D delivery route...</span>
        </div>
      );
    }

    const { resolved, rawQuery } = statusState;
    const hubObj = resolved.hub || mapState.hub;
    const distStrip = typeof resolved.roadKm === 'number' && (
      <div className="gmap-distance-strip">
        <div>
          <span className="gmap-dist-num">{resolved.roadKm} km</span>
          <span>from {hubObj.city} Medical Hub</span>
        </div>
        <div>
          <span className="gmap-dist-num">~{resolved.etaText}</span>
          <span>Est. Delivery Time</span>
        </div>
      </div>
    );

    if (/^\d{6}$/.test(rawQuery.trim()) && !isUpPincode(rawQuery.trim())) {
      return (
        <div className="gmap-status-card is-warn">
          <strong>✕ Pincode {rawQuery.trim()} is outside Uttar Pradesh</strong>
          <span>
            Pinned on Google Maps ({resolved.displayName || rawQuery}). ArogyaEasy express &amp;
            cold-chain pharmacy dispatch currently serves UP pincodes (20xxxx–28xxxx).
          </span>
          {distStrip}
        </div>
      );
    }

    if (!resolved.serviceable) {
      return (
        <div className="gmap-status-card is-warn">
          <strong>⚠ Outside UP Serviceable Zone</strong>
          <span>
            Showing "{resolved.displayName || rawQuery}" on Google Maps. Select a Uttar Pradesh
            address or pincode (20xxxx–28xxxx) for medicine delivery.
          </span>
          {distStrip}
        </div>
      );
    }

    const locTitle =
      resolved.displayName && resolved.displayName !== rawQuery
        ? resolved.displayName
        : `${resolved.city || hubObj.city}${resolved.pincode ? ' — ' + resolved.pincode : ''}`;

    return (
      <div className="gmap-status-card is-ok">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <strong>✓ Serviceable across UP · Express &amp; 2°C–8°C Cold-Chain</strong>
          <span className="badge badge-otc">{hubObj.city} Medical Hub</span>
        </div>
        <div>
          Pinned Home: <strong>{locTitle}</strong>
        </div>
        {distStrip}
      </div>
    );
  }

  return (
    <div className="gmap-locator-shell" id={`${idPrefix}Shell`} ref={shellRef}>
      <div className="gmap-controls-col">
        {headerContent}
        <form
          className="gmap-search-form"
          autoComplete="off"
          onSubmit={(e) => {
            e.preventDefault();
            executeSearch(inputVal, false);
          }}
        >
          <div className="gmap-input-wrap">
            <svg
              className="ui-icon ui-icon-sm gmap-search-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            <input
              ref={inputRef}
              type="text"
              className="form-control gmap-input"
              value={inputVal}
              onChange={handleInputChange}
              onFocus={() => {
                handleInputChange({ target: { value: inputVal } });
              }}
              placeholder="Search UP address, landmark or 6-digit pincode (e.g. 226010)"
              aria-label="Search address or pincode for Google Maps"
            />
            <div className={`gmap-suggest-dropdown${suggestOpen ? ' is-open' : ''}`} role="listbox">
              {suggestions.map((s) => (
                <button
                  key={s.query}
                  type="button"
                  className="gmap-suggest-item"
                  onClick={() => {
                    setInputVal(s.query);
                    setSuggestOpen(false);
                    executeSearch(s.query, false);
                  }}
                >
                  <div>
                    <strong>{s.title}</strong>
                    <span>{s.subtitle}</span>
                  </div>
                  <span className="badge badge-otc">{s.kind}</span>
                </button>
              ))}
            </div>
          </div>
          <button type="submit" className="btn btn-primary">{submitLabel}</button>
          <button
            type="button"
            className="btn btn-outline"
            disabled={gpsLoading}
            onClick={handleUseGps}
            title="Pin my current GPS location on Google Maps"
          >
            {gpsLoading ? 'Locating...' : 'Use GPS'}
          </button>
        </form>

        <div className="gmap-chip-row" aria-label="Quick UP Pincodes">
          {UP_PRESETS.slice(0, 6).map((p) => {
            const presetVal = `${p.label}, ${p.pincode}`;
            return (
              <button
                key={p.pincode}
                type="button"
                className="gmap-chip"
                onClick={() => {
                  setInputVal(presetVal);
                  executeSearch(presetVal, false);
                }}
              >
                {p.city} · {p.pincode}
              </button>
            );
          })}
        </div>

        <div className="gmap-status-box">{renderStatusBox()}</div>
      </div>

      <div className="gmap-frame-col" data-view-mode={viewMode}>
        <div className="gmap-frame-topbar">
          <div className="gmap-view-tabs" role="tablist" aria-label="Map view mode">
            {[
              { id: 'split', label: '3D + Google Map' },
              { id: '3d', label: '3D Route' },
              { id: 'google', label: 'Google Map' }
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                className={`gmap-mode-btn${viewMode === m.id ? ' is-active' : ''}`}
                onClick={() => setViewMode(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginLeft: 'auto' }}>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-sm"
              title="Get Google Maps turn-by-turn directions from Medical Hub to Home"
            >
              Directions ↗
            </a>
            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-sm"
            >
              Maps ↗
            </a>
          </div>
        </div>

        <div className="gmap-3d-stage">
          <canvas
            ref={canvasRef}
            className="gmap-3d-canvas"
            aria-label="Interactive 3D Delivery Route from Medical Pharmacy to Home"
          />
          <div className="gmap-3d-hud-top">
            <div className="gmap-3d-pill">
              <span data-3d-live-status>Calculating 3D route...</span>
              <div className="gmap-3d-progress">
                <div className="gmap-3d-progress-fill" data-3d-live-bar />
              </div>
            </div>
            <div className="gmap-3d-actions">
              <button
                type="button"
                className="gmap-3d-mini-btn"
                title="Replay 3D delivery ride"
                onClick={() => scene3dRef.current && scene3dRef.current.replay()}
              >
                Replay ↻
              </button>
              <button
                type="button"
                className="gmap-3d-mini-btn"
                title="Reset 3D angle"
                onClick={() => scene3dRef.current && scene3dRef.current.resetCamera()}
              >
                3D Reset
              </button>
            </div>
          </div>
          <div className="gmap-3d-hud-bottom">
            <span>
              <strong>{mapState.hub.city} Medical</strong> → <strong>{mapState.displayTitle}</strong>
              {mapState.roadKm ? ` · 📏 ${mapState.roadKm} km · ~${mapState.etaText}` : ''} · Drag to rotate
            </span>
          </div>
        </div>

        {mapFrameVisible ? (
          <iframe
            className="gmap-iframe"
            title="Live Google Map for delivery address and pincode"
            src={embedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : (
          <div
            className="gmap-iframe"
            style={{ display: 'grid', placeItems: 'center', fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}
          >
            Loading Google Map for {mapState.displayTitle}...
          </div>
        )}
      </div>
    </div>
  );
}
