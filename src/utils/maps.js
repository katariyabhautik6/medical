import { UP_HUBS } from '../data/pharmacyData';

export const HUB_COORDS = {
  lko: { lat: 26.8505, lng: 81.0080 },
  noi: { lat: 28.5708, lng: 77.3261 },
  knp: { lat: 26.4725, lng: 80.3519 },
  vns: { lat: 25.3109, lng: 82.9866 },
  agr: { lat: 27.2007, lng: 78.0067 },
  pry: { lat: 25.4517, lng: 81.8338 }
};

export const UP_PRESETS = [
  { label: 'Gomti Nagar, Lucknow', area: 'Gomti Nagar', city: 'Lucknow', pincode: '226010', state: 'Uttar Pradesh', hubId: 'lko', lat: 26.8542, lng: 81.0021 },
  { label: 'Hazratganj, Lucknow', area: 'Hazratganj', city: 'Lucknow', pincode: '226001', state: 'Uttar Pradesh', hubId: 'lko', lat: 26.8467, lng: 80.9462 },
  { label: 'Indira Nagar, Lucknow', area: 'Indira Nagar', city: 'Lucknow', pincode: '226016', state: 'Uttar Pradesh', hubId: 'lko', lat: 26.8837, lng: 80.9923 },
  { label: 'Alambagh, Lucknow', area: 'Alambagh', city: 'Lucknow', pincode: '226005', state: 'Uttar Pradesh', hubId: 'lko', lat: 26.8141, lng: 80.9035 },
  { label: 'Sector 18, Noida', area: 'Sector 18', city: 'Noida', pincode: '201301', state: 'Uttar Pradesh', hubId: 'noi', lat: 28.5708, lng: 77.3261 },
  { label: 'Sector 62, Noida', area: 'Sector 62', city: 'Noida', pincode: '201309', state: 'Uttar Pradesh', hubId: 'noi', lat: 28.6279, lng: 77.3649 },
  { label: 'Knowledge Park, Greater Noida', area: 'Knowledge Park', city: 'Greater Noida', pincode: '201310', state: 'Uttar Pradesh', hubId: 'noi', lat: 28.4744, lng: 77.5040 },
  { label: 'Indirapuram, Ghaziabad', area: 'Indirapuram', city: 'Ghaziabad', pincode: '201014', state: 'Uttar Pradesh', hubId: 'noi', lat: 28.6415, lng: 77.3714 },
  { label: 'Civil Lines, Kanpur', area: 'Civil Lines', city: 'Kanpur', pincode: '208001', state: 'Uttar Pradesh', hubId: 'knp', lat: 26.4725, lng: 80.3519 },
  { label: 'Swaroop Nagar, Kanpur', area: 'Swaroop Nagar', city: 'Kanpur', pincode: '208002', state: 'Uttar Pradesh', hubId: 'knp', lat: 26.4847, lng: 80.3137 },
  { label: 'Sigra, Varanasi', area: 'Sigra', city: 'Varanasi', pincode: '221002', state: 'Uttar Pradesh', hubId: 'vns', lat: 25.3109, lng: 82.9866 },
  { label: 'Lanka (BHU), Varanasi', area: 'Lanka', city: 'Varanasi', pincode: '221005', state: 'Uttar Pradesh', hubId: 'vns', lat: 25.2797, lng: 82.9999 },
  { label: 'Sanjay Place, Agra', area: 'Sanjay Place', city: 'Agra', pincode: '282002', state: 'Uttar Pradesh', hubId: 'agr', lat: 27.2007, lng: 78.0067 },
  { label: 'Tajganj, Agra', area: 'Tajganj', city: 'Agra', pincode: '282001', state: 'Uttar Pradesh', hubId: 'agr', lat: 27.1636, lng: 78.0422 },
  { label: 'Civil Lines, Prayagraj', area: 'Civil Lines', city: 'Prayagraj', pincode: '211001', state: 'Uttar Pradesh', hubId: 'pry', lat: 25.4517, lng: 81.8338 },
  { label: 'Arogya Mandir, Gorakhpur', area: 'Basharatpur', city: 'Gorakhpur', pincode: '273003', state: 'Uttar Pradesh', hubId: 'vns', lat: 26.7876, lng: 83.3812 },
  { label: 'Golghar, Gorakhpur', area: 'Golghar', city: 'Gorakhpur', pincode: '273001', state: 'Uttar Pradesh', hubId: 'vns', lat: 26.7606, lng: 83.3732 },
  { label: 'Shastri Nagar, Meerut', area: 'Shastri Nagar', city: 'Meerut', pincode: '250004', state: 'Uttar Pradesh', hubId: 'noi', lat: 28.9587, lng: 77.7279 },
  { label: 'Civil Lines, Bareilly', area: 'Civil Lines', city: 'Bareilly', pincode: '243001', state: 'Uttar Pradesh', hubId: 'lko', lat: 28.3670, lng: 79.4304 },
  { label: 'Ram Path, Ayodhya', area: 'Ram Path', city: 'Ayodhya', pincode: '224123', state: 'Uttar Pradesh', hubId: 'lko', lat: 26.7922, lng: 82.1998 },
  { label: 'Civil Lines, Aligarh', area: 'Civil Lines', city: 'Aligarh', pincode: '202001', state: 'Uttar Pradesh', hubId: 'agr', lat: 27.8974, lng: 78.0880 }
];

export function extractPincode(text) {
  const match = String(text || '').match(/\b([1-8]\d{5})\b/);
  return match ? match[1] : '';
}

export function isUpPincode(pin) {
  return /^2[0-8]\d{4}$/.test(String(pin || '').trim());
}

export function haversineKm(lat1, lng1, lat2, lng2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function findNearestHubByCoords(lat, lng) {
  let bestHub = UP_HUBS[0];
  let bestKm = Infinity;
  UP_HUBS.forEach((h) => {
    const c = HUB_COORDS[h.id];
    if (!c) return;
    const d = haversineKm(lat, lng, c.lat, c.lng);
    if (d < bestKm) {
      bestKm = d;
      bestHub = h;
    }
  });
  return { hub: bestHub, straightKm: bestKm };
}

export function formatEtaFromRoadKm(roadKm) {
  if (roadKm <= 35) {
    const mins = Math.max(10, Math.round(10 + (roadKm / 26) * 60));
    return `${mins} mins`;
  }
  const totalMins = Math.round(25 + (roadKm / 48) * 60);
  const hrs = Math.floor(totalMins / 60);
  const remMins = totalMins % 60;
  return remMins > 0 ? `${hrs} hr ${remMins} min` : `${hrs} hrs`;
}

export function computeRouteMetrics(destLat, destLng, fallbackHubId) {
  let hub = UP_HUBS.find((h) => h.id === fallbackHubId) || UP_HUBS[0];
  let straightKm = 4.2;

  if (typeof destLat === 'number' && typeof destLng === 'number' && !Number.isNaN(destLat) && !Number.isNaN(destLng)) {
    const nearest = findNearestHubByCoords(destLat, destLng);
    if (nearest.hub && Number.isFinite(nearest.straightKm)) {
      hub = nearest.hub;
      straightKm = nearest.straightKm;
    }
  }

  const roadKm = Math.max(0.5, Number((straightKm * 1.24).toFixed(1)));
  const straightRounded = Math.max(0.4, Number(straightKm.toFixed(1)));
  return {
    hub,
    hubCoords: HUB_COORDS[hub.id] || HUB_COORDS.lko,
    straightKm: straightRounded,
    roadKm,
    etaText: formatEtaFromRoadKm(roadKm)
  };
}

export function inferHubId(rawInput, pincode, cityText) {
  const text = `${rawInput || ''} ${cityText || ''}`.toLowerCase();
  const pin = String(pincode || extractPincode(rawInput) || '');

  if (/noida|ghaziabad|meerut|hapur|bulandshahr|muzaffarnagar|saharanpur|shamli|baghpat/.test(text)) return 'noi';
  if (/kanpur|unnao|jhansi|kanpur dehat|banda|hamirpur|mahoba|orai/.test(text)) return 'knp';
  if (/varanasi|banaras|kashi|gorakhpur|mirzapur|jaunpur|azamgarh|ballia|ghazipur|deoria|mau|basti/.test(text)) return 'vns';
  if (/agra|mathura|vrindavan|aligarh|firozabad|etawah|mainpuri|hathras/.test(text)) return 'agr';
  if (/prayagraj|allahabad|pratapgarh|kaushambi|fatehpur|chitrakoot/.test(text)) return 'pry';
  if (/lucknow|ayodhya|faizabad|barabanki|sitapur|bareilly|moradabad|rampur|shahjahanpur|rae bareli|sultanpur|gonda|bahraich/.test(text)) return 'lko';

  if (pin.length === 6) {
    const p3 = Number(pin.slice(0, 3));
    if (p3 === 201 || (p3 >= 245 && p3 <= 251)) return 'noi';
    if (p3 >= 208 && p3 <= 209) return 'knp';
    if ((p3 >= 221 && p3 <= 223) || (p3 >= 231 && p3 <= 233) || (p3 >= 272 && p3 <= 277)) return 'vns';
    if ((p3 >= 202 && p3 <= 207) || (p3 >= 281 && p3 <= 283)) return 'agr';
    if ((p3 >= 210 && p3 <= 212) || p3 === 230 || (p3 >= 284 && p3 <= 285)) return 'pry';
  }
  return 'lko';
}

export function formatMapQuery(rawInput) {
  const clean = String(rawInput || '').trim();
  if (!clean) return 'Lucknow 226010, Uttar Pradesh, India';
  if (/^-?\d+(\.\d+)?\s*,\s*-?\d+(\.\d+)?$/.test(clean)) {
    return clean.replace(/\s+/g, '');
  }
  if (/^\d{6}$/.test(clean)) {
    return isUpPincode(clean) ? `${clean}, Uttar Pradesh, India` : `${clean}, India`;
  }
  if (/india/i.test(clean)) {
    return clean;
  }
  const pin = extractPincode(clean);
  if (pin && isUpPincode(pin) && !/uttar pradesh|\bup\b/i.test(clean)) {
    return `${clean}, Uttar Pradesh, India`;
  }
  return `${clean}, India`;
}

export function buildGoogleEmbedUrl(rawInput, customZoom) {
  const clean = String(rawInput || '').trim();
  const isCoord = /^-?\d+(\.\d+)?\s*,\s*-?\d+(\.\d+)?$/.test(clean);
  const isPinOnly = /^\d{6}$/.test(clean);
  const zoom = customZoom || (isCoord ? 16 : isPinOnly ? 13 : 15);
  const query = formatMapQuery(clean);
  return `https://maps.google.com/maps?hl=en&q=${encodeURIComponent(query)}&t=m&z=${zoom}&ie=UTF8&iwloc=B&output=embed`;
}

export function buildGoogleExternalUrl(rawInput) {
  const query = formatMapQuery(rawInput);
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function buildGoogleDirectionsUrl(hubAddress, destQuery) {
  return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(hubAddress)}&destination=${encodeURIComponent(formatMapQuery(destQuery))}&travelmode=two_wheeler`;
}

async function fetchJsonWithTimeout(url, timeoutMs) {
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs || 3500) : null;
  try {
    const res = await fetch(url, ctrl ? { signal: ctrl.signal } : undefined);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

function matchLocalPreset(rawInput) {
  const clean = String(rawInput || '').trim();
  const q = clean.toLowerCase();
  const pin = extractPincode(clean);
  if (pin) {
    const byPin = UP_PRESETS.find((p) => p.pincode === pin);
    if (byPin) return byPin;
  }
  return UP_PRESETS.find(
    (p) => q === p.label.toLowerCase() || (p.area.toLowerCase().includes(q) && q.length >= 4) || q === p.city.toLowerCase()
  ) || null;
}

export async function resolveLocation(rawInput) {
  const clean = String(rawInput || '').trim();
  const pin = extractPincode(clean);
  const localPreset = matchLocalPreset(clean);
  const fallbackHubId = inferHubId(clean, pin || (localPreset && localPreset.pincode), localPreset && localPreset.city);
  const fallbackHubCoord = HUB_COORDS[fallbackHubId] || HUB_COORDS.lko;

  let resolved = {
    query: clean || 'Gomti Nagar, Lucknow 226010',
    mapQuery: formatMapQuery(clean),
    area: localPreset ? localPreset.area : '',
    city: localPreset ? localPreset.city : '',
    district: localPreset ? localPreset.city : '',
    state: localPreset ? localPreset.state : isUpPincode(pin) ? 'Uttar Pradesh' : '',
    pincode: pin || (localPreset ? localPreset.pincode : ''),
    lat: localPreset ? localPreset.lat : fallbackHubCoord.lat + 0.022,
    lng: localPreset ? localPreset.lng : fallbackHubCoord.lng + 0.018,
    serviceable: false,
    hubId: fallbackHubId,
    displayName: clean,
    source: localPreset ? 'preset' : 'direct'
  };

  const normalizedClean = clean.toLowerCase().replace(/[\s,]+/g, ' ');
  const exactLocalPreset = Boolean(
    localPreset &&
      (normalizedClean === `${localPreset.label} ${localPreset.pincode}`.toLowerCase().replace(/[\s,]+/g, ' ') ||
        normalizedClean === localPreset.label.toLowerCase().replace(/[\s,]+/g, ' ') ||
        (/^\d{6}$/.test(clean) && localPreset.pincode === clean))
  );

  if (exactLocalPreset) {
    resolved.displayName = `${localPreset.label}, Uttar Pradesh — ${localPreset.pincode}`;
    resolved.mapQuery = `${localPreset.label}, ${localPreset.pincode}, Uttar Pradesh, India`;
    resolved.source = 'preset';
  } else if (/^-?\d+(\.\d+)?\s*,\s*-?\d+(\.\d+)?$/.test(clean)) {
    const [latStr, lonStr] = clean.split(',').map((n) => n.trim());
    resolved.lat = Number(latStr);
    resolved.lng = Number(lonStr);
    const rev = await fetchJsonWithTimeout(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${encodeURIComponent(latStr)}&lon=${encodeURIComponent(lonStr)}&addressdetails=1`,
      3500
    );
    if (rev && rev.address) {
      const a = rev.address;
      resolved.area = a.suburb || a.neighbourhood || a.road || a.town || '';
      resolved.city = a.city || a.town || a.village || a.state_district || '';
      resolved.district = a.state_district || resolved.city;
      resolved.state = a.state || '';
      resolved.pincode = extractPincode(a.postcode || '') || '';
      resolved.displayName = rev.display_name || clean;
      resolved.mapQuery = `${latStr},${lonStr}`;
      resolved.source = 'gps';
    }
  } else if (/^\d{6}$/.test(clean)) {
    const postal = await fetchJsonWithTimeout(`https://api.postalpincode.in/pincode/${encodeURIComponent(clean)}`, 3500);
    const entry = Array.isArray(postal) && postal[0] && postal[0].Status === 'Success' && Array.isArray(postal[0].PostOffice)
      ? postal[0].PostOffice[0]
      : null;
    if (entry) {
      resolved.area = entry.Name || resolved.area;
      resolved.city = entry.District || entry.Block || resolved.city;
      resolved.district = entry.District || resolved.district;
      resolved.state = entry.State || resolved.state;
      resolved.pincode = clean;
      resolved.displayName = `${entry.Name}, ${entry.District}, ${entry.State} — ${clean}`;
      resolved.mapQuery = `${clean} ${entry.Name}, ${entry.District}, ${entry.State}, India`;
      resolved.source = 'indiapost';
    }
    const pinGeoQuery = entry ? `${clean} ${entry.District} ${entry.State}` : `${clean}, India`;
    const pinGeo = await fetchJsonWithTimeout(
      `https://nominatim.openstreetmap.org/search?format=json&countrycodes=in&limit=1&q=${encodeURIComponent(pinGeoQuery)}`,
      3000
    );
    if (Array.isArray(pinGeo) && pinGeo[0]) {
      resolved.lat = Number(pinGeo[0].lat);
      resolved.lng = Number(pinGeo[0].lon);
    }
  } else if (clean.length >= 3) {
    let geo = await fetchJsonWithTimeout(
      `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&countrycodes=in&limit=1&q=${encodeURIComponent(clean)}`,
      3500
    );
    if ((!Array.isArray(geo) || !geo.length) && pin) {
      geo = await fetchJsonWithTimeout(
        `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&countrycodes=in&limit=1&q=${encodeURIComponent(pin + ', India')}`,
        3000
      );
    }
    if (Array.isArray(geo) && geo[0]) {
      const hit = geo[0];
      const a = hit.address || {};
      resolved.area = a.suburb || a.neighbourhood || a.road || a.town || resolved.area;
      resolved.city = a.city || a.town || a.village || a.state_district || resolved.city;
      resolved.district = a.state_district || resolved.city;
      resolved.state = a.state || resolved.state;
      resolved.pincode = pin || extractPincode(a.postcode || '') || resolved.pincode;
      resolved.displayName = hit.display_name || clean;
      resolved.mapQuery = clean;
      resolved.lat = Number(hit.lat);
      resolved.lng = Number(hit.lon);
      resolved.source = 'nominatim';
    }
  }

  const metrics = computeRouteMetrics(resolved.lat, resolved.lng, inferHubId(resolved.displayName, resolved.pincode, resolved.city));
  const upHub = metrics.hub;
  resolved.hub = upHub;
  resolved.hubId = upHub.id;
  resolved.straightKm = metrics.straightKm;
  resolved.roadKm = metrics.roadKm;
  resolved.etaText = metrics.etaText;

  if (!resolved.city && upHub && /uttar pradesh/i.test(resolved.state || '')) {
    resolved.city = upHub.city;
  }

  const mentionsUpState = /uttar pradesh/i.test(resolved.state || '') || /uttar pradesh|\bup\b/i.test(clean);
  const matchesUpHubCity = UP_HUBS.some((h) =>
    `${clean} ${resolved.city} ${resolved.district}`.toLowerCase().includes(h.city.toLowerCase())
  );
  const validNonUpPin = resolved.pincode && !isUpPincode(resolved.pincode);

  resolved.serviceable = !validNonUpPin && (
    isUpPincode(resolved.pincode) ||
    mentionsUpState ||
    matchesUpHubCity ||
    Boolean(localPreset) ||
    /noida|kanpur|lucknow|varanasi|agra|prayagraj|gorakhpur|meerut|bareilly|ghaziabad|ayodhya|aligarh|jhansi|mathura/i.test(`${clean} ${resolved.city}`)
  );

  const shortCity = resolved.city || (upHub ? upHub.city : 'Uttar Pradesh');
  const shortArea = resolved.area && resolved.area.toLowerCase() !== shortCity.toLowerCase() ? resolved.area : '';
  const labelBase = shortArea || shortCity;
  resolved.shortLabel = resolved.pincode ? `${labelBase} · ${resolved.pincode}` : labelBase;
  return resolved;
}

export async function getSuggestions(query, savedAddresses) {
  const clean = String(query || '').trim().toLowerCase();
  const items = [];
  const seen = new Set();

  function pushItem(item) {
    const k = (item.query || '').toLowerCase();
    if (!k || seen.has(k)) return;
    seen.add(k);
    items.push(item);
  }

  (savedAddresses || []).forEach((a) => {
    const hay = `${a.label} ${a.line1} ${a.city} ${a.pincode}`.toLowerCase();
    if (!clean || hay.includes(clean)) {
      pushItem({
        kind: 'Saved Address',
        title: `${a.label} — ${a.city} ${a.pincode}`,
        subtitle: a.line1,
        query: `${a.line1}, ${a.city} ${a.pincode}, Uttar Pradesh`,
        pincode: a.pincode,
        city: a.city
      });
    }
  });

  UP_PRESETS.forEach((p) => {
    const hay = `${p.label} ${p.area} ${p.city} ${p.pincode}`.toLowerCase();
    if (!clean || hay.includes(clean)) {
      pushItem({
        kind: 'UP Pincode',
        title: `${p.label} · ${p.pincode}`,
        subtitle: `${p.city}, Uttar Pradesh`,
        query: `${p.label}, ${p.pincode}`,
        pincode: p.pincode,
        city: p.city
      });
    }
  });

  if (clean.length >= 3 && !/^\d{6}$/.test(clean)) {
    const remote = await fetchJsonWithTimeout(
      `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&countrycodes=in&limit=4&q=${encodeURIComponent(query.trim())}`,
      2500
    );
    if (Array.isArray(remote)) {
      remote.forEach((r) => {
        const a = r.address || {};
        const pin = extractPincode(a.postcode || '');
        const city = a.city || a.town || a.village || a.state_district || '';
        pushItem({
          kind: 'Google Map Match',
          title: r.name || (r.display_name || '').split(',')[0],
          subtitle: r.display_name,
          query: r.display_name,
          pincode: pin,
          city: city
        });
      });
    }
  }

  return items.slice(0, 7);
}

export function create3dDeliveryScene(canvas, opts) {
  if (!canvas || typeof canvas.getContext !== 'function') {
    return { setRoute: () => {}, replay: () => {}, resetCamera: () => {}, destroy: () => {} };
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) return { setRoute: () => {}, replay: () => {}, resetCamera: () => {}, destroy: () => {} };

  let state = {
    hubCity: (opts && opts.hubCity) || 'Lucknow',
    homeLabel: (opts && opts.homeLabel) || 'Your Home',
    roadKm: (opts && opts.roadKm) || 3.8,
    etaText: (opts && opts.etaText) || '18 mins',
    serviceable: opts && typeof opts.serviceable === 'boolean' ? opts.serviceable : true
  };

  let yaw = -0.22;
  let pitch = 0.62;
  let progress = 0;
  let holdTimer = 0;
  let lastTime = 0;
  let rafId = null;
  let isSceneVisible = true;
  let dragging = false;
  let lastPtrX = 0;
  let lastPtrY = 0;
  let cachedW = 520;
  let cachedH = 260;
  let cachedDpr = Math.min(window.devicePixelRatio || 1, 1.75);
  let lastHudStatusText = '';
  let lastHudBarWidth = '';

  const reduceMotion = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) progress = 0.58;

  function updateCanvasSize() {
    cachedDpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const rect = canvas.getBoundingClientRect();
    cachedW = Math.max(260, Math.round(rect.width || 520));
    cachedH = Math.max(200, Math.round(rect.height || 260));
    const tw = Math.round(cachedW * cachedDpr);
    const th = Math.round(cachedH * cachedDpr);
    if (canvas.width !== tw || canvas.height !== th) {
      canvas.width = tw;
      canvas.height = th;
    }
    ctx.setTransform(cachedDpr, 0, 0, cachedDpr, 0, 0);
  }

  const blocks = [
    { x: -3.25, z: -1.45, w: 0.62, d: 0.50, h: 0.64, color: '#dbe8ee', roof: '#c3d6df' },
    { x: -2.25, z: -1.50, w: 0.58, d: 0.48, h: 0.48, color: '#e5eef2', roof: '#cfdfe7' },
    { x: -1.20, z: -1.52, w: 0.68, d: 0.46, h: 0.72, color: '#d7e6ec', roof: '#bdd3de' },
    { x: -0.15, z: -1.48, w: 0.62, d: 0.50, h: 0.56, color: '#e2edf2', roof: '#cbdde5' },
    { x: 0.92, z: -1.52, w: 0.64, d: 0.46, h: 0.68, color: '#d9e7ee', roof: '#bfd4df' },
    { x: 1.98, z: -1.50, w: 0.56, d: 0.48, h: 0.44, color: '#e6eff3', roof: '#d2e1e8' },
    { x: 3.15, z: -1.42, w: 0.66, d: 0.52, h: 0.60, color: '#d5e5ec', roof: '#bcd3de' },
    { x: -3.32, z: 1.38, w: 0.54, d: 0.44, h: 0.34, color: '#e4eef3', roof: '#cedee6' },
    { x: 3.28, z: 1.36, w: 0.56, d: 0.44, h: 0.38, color: '#dceaf0', roof: '#c4d8e2' }
  ];

  const parks = [
    { x: -0.70, z: 1.48, w: 0.95, d: 0.46 },
    { x: 0.95, z: 1.48, w: 0.90, d: 0.46 },
    { x: 0.05, z: -0.65, w: 0.64, d: 0.34 }
  ];

  function project(wx, wy, wz, width, height) {
    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);

    const rx = wx * cy - wz * sy;
    const rz = wx * sy + wz * cy;

    const ry = wy * cp - rz * sp;
    const depth = wy * sp + rz * cp;

    const cameraDist = 7.2;
    const fov = Math.min(width * 0.90, height * 2.15);
    const scale = fov / (cameraDist + depth);
    return {
      x: width * 0.5 + rx * scale,
      y: height * 0.60 - ry * scale,
      z: depth,
      scale
    };
  }

  function drawPoly(pts, fill, stroke, lineWidth) {
    if (!pts.length) return;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth || 1;
      ctx.stroke();
    }
  }

  function drawBox3D(cx, cy, cz, w, h, d, colors, W, H) {
    const hw = w / 2;
    const hd = d / 2;
    const corners = [
      project(cx - hw, cy, cz - hd, W, H),
      project(cx + hw, cy, cz - hd, W, H),
      project(cx + hw, cy, cz + hd, W, H),
      project(cx - hw, cy, cz + hd, W, H),
      project(cx - hw, cy + h, cz - hd, W, H),
      project(cx + hw, cy + h, cz - hd, W, H),
      project(cx + hw, cy + h, cz + hd, W, H),
      project(cx - hw, cy + h, cz + hd, W, H)
    ];

    const faces = [
      { idx: [0, 1, 5, 4], color: colors.sideA, z: (corners[0].z + corners[1].z + corners[5].z + corners[4].z) / 4 },
      { idx: [1, 2, 6, 5], color: colors.sideB, z: (corners[1].z + corners[2].z + corners[6].z + corners[5].z) / 4 },
      { idx: [2, 3, 7, 6], color: colors.sideA, z: (corners[2].z + corners[3].z + corners[7].z + corners[6].z) / 4 },
      { idx: [3, 0, 4, 7], color: colors.sideB, z: (corners[3].z + corners[0].z + corners[4].z + corners[7].z) / 4 },
      { idx: [4, 5, 6, 7], color: colors.top, z: (corners[4].z + corners[5].z + corners[6].z + corners[7].z) / 4 - 0.1 }
    ].sort((a, b) => b.z - a.z);

    faces.forEach((f) => {
      drawPoly(
        f.idx.map((i) => corners[i]),
        f.color,
        'rgba(15, 23, 42, 0.08)',
        0.8
      );
    });
  }

  function routePointAt(t) {
    const p0 = { x: -1.68, z: 0.25 };
    const p1 = { x: -0.60, z: 0.72 };
    const p2 = { x: 0.65, z: -0.58 };
    const p3 = { x: 1.68, z: -0.15 };
    const u = 1 - t;
    const x = u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x;
    const z = u * u * u * p0.z + 3 * u * u * t * p1.z + 3 * u * t * t * p2.z + t * t * t * p3.z;
    return { x, z };
  }

  function drawPill(px, py, text, bg, textColor, border, maxW) {
    ctx.save();
    ctx.font = '700 10.5px "IBM Plex Sans", system-ui, sans-serif';
    let label = text;
    const padX = 8;
    if (maxW && ctx.measureText(label).width + padX * 2 > maxW) {
      while (label.length > 6 && ctx.measureText(label + '…').width + padX * 2 > maxW) {
        label = label.slice(0, -1);
      }
      label += '…';
    }
    const w = ctx.measureText(label).width + padX * 2;
    const h = 21;
    const cx = Math.max(w / 2 + 8, Math.min((ctx.canvas.width / Math.min(window.devicePixelRatio || 1, 2)) - w / 2 - 8, px));
    const ch = ctx.canvas.height / Math.min(window.devicePixelRatio || 1, 2);
    const cy = Math.max(44, Math.min(ch - 38, py));
    const rx = cx - w / 2;
    const ry = cy - h / 2;

    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(rx, ry, w, h, 999);
    } else {
      ctx.rect(rx, ry, w, h);
    }
    ctx.fillStyle = bg;
    ctx.fill();
    if (border) {
      ctx.strokeStyle = border;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    ctx.fillStyle = textColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, cx, cy + 0.5);
    ctx.restore();
  }

  function drawDeliveryRider(cx, cy, facing, tiltAngle, wheelSpin, ts) {
    ctx.save();
    ctx.translate(cx, cy);

    ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
    ctx.beginPath();
    ctx.ellipse(0, 4, 24, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.scale(facing, 1);
    ctx.rotate(tiltAngle);

    const windShift = (ts * 0.04) % 8;
    ctx.strokeStyle = 'rgba(16, 132, 126, 0.45)';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-25 - windShift, -14);
    ctx.lineTo(-34 - windShift, -14);
    ctx.moveTo(-22 - windShift, -8);
    ctx.lineTo(-30 - windShift, -8);
    ctx.stroke();

    [-13, 14].forEach((wx) => {
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(wx, -3, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.arc(wx, -3, 3.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(wx + Math.cos(wheelSpin) * 3, -3 + Math.sin(wheelSpin) * 3);
      ctx.lineTo(wx - Math.cos(wheelSpin) * 3, -3 - Math.sin(wheelSpin) * 3);
      ctx.stroke();
    });

    const beam = ctx.createLinearGradient(18, -14, 48, -10);
    beam.addColorStop(0, 'rgba(250, 204, 21, 0.65)');
    beam.addColorStop(1, 'rgba(250, 204, 21, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(16, -15);
    ctx.lineTo(48, -22);
    ctx.lineTo(48, -4);
    ctx.lineTo(16, -11);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#0f766e';
    ctx.beginPath();
    ctx.moveTo(-17, -6);
    ctx.lineTo(-10, -14);
    ctx.lineTo(5, -14);
    ctx.lineTo(10, -18);
    ctx.lineTo(17, -15);
    ctx.lineTo(15, -5);
    ctx.lineTo(-15, -5);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(10, -21);
    ctx.lineTo(14, -3);
    ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(17, -14, 2.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#0f766e';
    ctx.lineWidth = 1.6;
    ctx.fillRect(-20, -26, 13, 12);
    ctx.strokeRect(-20, -26, 13, 12);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(-14.6, -23.2, 2.2, 6.4);
    ctx.fillRect(-16.7, -21.1, 6.4, 2.2);

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-6, -16, 10, 3.5);
    ctx.strokeStyle = '#1e3a8a';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(-1, -15);
    ctx.lineTo(4, -10);
    ctx.lineTo(3, -5);
    ctx.stroke();

    ctx.strokeStyle = '#14b8a6';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-2, -16);
    ctx.lineTo(2, -26);
    ctx.stroke();

    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(2, -24);
    ctx.lineTo(10, -20);
    ctx.stroke();

    ctx.fillStyle = '#0f766e';
    ctx.beginPath();
    ctx.arc(3, -31, 4.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#bae6fd';
    ctx.beginPath();
    ctx.arc(5.5, -31, 2.2, -0.7, 0.7);
    ctx.fill();

    ctx.restore();
  }

  function renderFrame(ts) {
    rafId = null;
    if (!lastTime) lastTime = ts;
    const dt = Math.min(0.05, (ts - lastTime) / 1000);
    lastTime = ts;

    if (!reduceMotion && isSceneVisible) {
      if (progress < 1) {
        progress = Math.min(1, progress + dt * 0.14);
        if (progress >= 1) holdTimer = 1.6;
      } else {
        holdTimer -= dt;
        if (holdTimer <= 0) progress = 0;
      }
    }

    const W = cachedW;
    const H = cachedH;
    ctx.setTransform(cachedDpr, 0, 0, cachedDpr, 0, 0);

    const isDarkScene = typeof document !== 'undefined' && document.documentElement && document.documentElement.getAttribute('data-theme') === 'dark';

    const skyGrad = ctx.createLinearGradient(0, 0, 0, H);
    skyGrad.addColorStop(0, isDarkScene ? '#070a10' : '#eaf5f8');
    skyGrad.addColorStop(1, isDarkScene ? '#0f1622' : '#d3eaef');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, H);

    drawBox3D(0, -0.16, 0, 7.8, 0.16, 4.2, {
      top: isDarkScene ? '#121923' : '#f4f9fb',
      sideA: isDarkScene ? '#0a0e15' : '#cbdce3',
      sideB: isDarkScene ? '#06090e' : '#b9cfd8'
    }, W, H);

    ctx.strokeStyle = isDarkScene ? 'rgba(45, 212, 191, 0.16)' : 'rgba(16, 132, 126, 0.11)';
    ctx.lineWidth = 1;
    for (let gx = -3.5; gx <= 3.51; gx += 0.65) {
      const a = project(gx, 0.002, -2.0, W, H);
      const b = project(gx, 0.002, 2.0, W, H);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
    for (let gz = -1.8; gz <= 1.81; gz += 0.6) {
      const a = project(-3.7, 0.002, gz, W, H);
      const b = project(3.7, 0.002, gz, W, H);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }

    parks.forEach((pk) => {
      drawBox3D(pk.x, 0, pk.z, pk.w, 0.03, pk.d, {
        top: isDarkScene ? '#133a2c' : '#bfe8d5',
        sideA: isDarkScene ? '#0e2b20' : '#93d3b6',
        sideB: isDarkScene ? '#0a2018' : '#7ec4a4'
      }, W, H);
    });

    const medPos = { x: -2.05, z: 0.25 };
    const homePos = { x: 2.05, z: -0.15 };

    const sceneItems = blocks.map((b) => ({
      kind: 'block',
      data: b,
      depth: project(b.x, b.h / 2, b.z, W, H).z
    }));
    sceneItems.push({ kind: 'medical', depth: project(medPos.x, 0.35, medPos.z, W, H).z });
    sceneItems.push({ kind: 'home', depth: project(homePos.x, 0.35, homePos.z, W, H).z });
    sceneItems.sort((a, b) => b.depth - a.depth);

    const steps = 48;
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const p = routePointAt(i / steps);
      pts.push(project(p.x, 0.02, p.z, W, H));
    }

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 14;
    ctx.stroke();

    ctx.beginPath();
    pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.setLineDash([8, 7]);
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 3.2;
    ctx.stroke();
    ctx.setLineDash([]);

    const activeIdx = Math.max(1, Math.round(progress * steps));
    ctx.beginPath();
    for (let i = 0; i <= activeIdx; i++) {
      if (i === 0) ctx.moveTo(pts[i].x, pts[i].y);
      else ctx.lineTo(pts[i].x, pts[i].y);
    }
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 5.5;
    ctx.stroke();
    ctx.restore();

    const bob = Math.sin(ts * 0.004) * 0.04;
    const pulse = (ts * 0.0012) % 1;

    const medGround = project(medPos.x, 0.01, medPos.z, W, H);
    ctx.beginPath();
    ctx.ellipse(medGround.x, medGround.y, (16 + pulse * 24) * (medGround.scale / 68), (7 + pulse * 11) * (medGround.scale / 68), 0, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(16, 132, 126, ${(1 - pulse) * 0.6})`;
    ctx.lineWidth = 2;
    ctx.stroke();

    const homeGround = project(homePos.x, 0.01, homePos.z, W, H);
    ctx.beginPath();
    ctx.ellipse(homeGround.x, homeGround.y, (16 + ((pulse + 0.5) % 1) * 24) * (homeGround.scale / 68), (7 + ((pulse + 0.5) % 1) * 11) * (homeGround.scale / 68), 0, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(220, 38, 38, ${(1 - ((pulse + 0.5) % 1)) * 0.55})`;
    ctx.lineWidth = 2;
    ctx.stroke();

    sceneItems.forEach((item) => {
      if (item.kind === 'block') {
        const b = item.data;
        drawBox3D(b.x, 0, b.z, b.w, b.h, b.d, {
          top: isDarkScene ? '#1e2736' : b.roof,
          sideA: isDarkScene ? '#161d29' : b.color,
          sideB: isDarkScene ? '#101620' : '#c8dbe3'
        }, W, H);
      } else if (item.kind === 'medical') {
        drawBox3D(medPos.x, 0, medPos.z, 0.72, 0.66, 0.62, {
          top: '#14b8a6',
          sideA: '#ffffff',
          sideB: '#d9efed'
        }, W, H);
        drawBox3D(medPos.x, 0.66, medPos.z, 0.48, 0.14, 0.40, {
          top: '#0f766e',
          sideA: '#10847e',
          sideB: '#0c5f5a'
        }, W, H);
        const crossPt = project(medPos.x, 0.96 + bob * 0.3, medPos.z, W, H);
        drawPill(crossPt.x, crossPt.y, `🏥 ${state.hubCity} Medical`, '#0f766e', '#ffffff', '#ffffff', 155);
      } else if (item.kind === 'home') {
        drawBox3D(homePos.x, 0, homePos.z, 0.64, 0.46, 0.56, {
          top: '#f8fafc',
          sideA: '#fff7ed',
          sideB: '#ffedd5'
        }, W, H);
        const rCorners = [
          project(homePos.x - 0.35, 0.46, homePos.z - 0.31, W, H),
          project(homePos.x + 0.35, 0.46, homePos.z - 0.31, W, H),
          project(homePos.x + 0.35, 0.46, homePos.z + 0.31, W, H),
          project(homePos.x - 0.35, 0.46, homePos.z + 0.31, W, H),
          project(homePos.x, 0.76, homePos.z, W, H)
        ];
        drawPoly([rCorners[0], rCorners[1], rCorners[4]], '#ea580c', 'rgba(0,0,0,0.1)', 0.8);
        drawPoly([rCorners[1], rCorners[2], rCorners[4]], '#c2410c', 'rgba(0,0,0,0.1)', 0.8);
        drawPoly([rCorners[2], rCorners[3], rCorners[4]], '#ea580c', 'rgba(0,0,0,0.1)', 0.8);
        drawPoly([rCorners[3], rCorners[0], rCorners[4]], '#f97316', 'rgba(0,0,0,0.1)', 0.8);

        const pinHead = project(homePos.x, 0.94 + bob * 0.4, homePos.z, W, H);
        drawPill(pinHead.x, pinHead.y, `🏠 ${state.homeLabel}`, '#dc2626', '#ffffff', '#ffffff', 165);
      }
    });

    const cur = routePointAt(progress);
    const ahead = routePointAt(Math.min(1, progress + 0.025));
    const pCur = project(cur.x, 0.02, cur.z, W, H);
    const pNext = project(ahead.x, 0.02, ahead.z, W, H);
    const dirX = pNext.x - pCur.x;
    const dirY = pNext.y - pCur.y;
    const facing = dirX < -0.2 ? -1 : 1;
    const rawSlope = Math.atan2(dirY, Math.abs(dirX) || 1);
    const tiltAngle = Math.max(-0.24, Math.min(0.24, rawSlope * facing));

    drawDeliveryRider(pCur.x, pCur.y, facing, tiltAngle, ts * 0.018, ts);

    const remainingKm = Math.max(0, Number((state.roadKm * (1 - progress)).toFixed(1)));
    if (progress >= 0.96) {
      drawPill(pCur.x, pCur.y - 46, '✓ Arrived!', '#0f172a', '#ffffff', '#14b8a6');
    }

    const hudStatus = canvas.parentElement && canvas.parentElement.querySelector('[data-3d-live-status]');
    const hudBar = canvas.parentElement && canvas.parentElement.querySelector('[data-3d-live-bar]');
    if (hudStatus) {
      const nextStatus = progress >= 0.96
        ? `Delivered at Home (${state.roadKm} km completed)`
        : `${remainingKm} km left · ETA ${state.etaText}`;
      if (nextStatus !== lastHudStatusText) {
        lastHudStatusText = nextStatus;
        hudStatus.textContent = nextStatus;
      }
    }
    if (hudBar) {
      const nextWidth = `${Math.round(progress * 100)}%`;
      if (nextWidth !== lastHudBarWidth) {
        lastHudBarWidth = nextWidth;
        hudBar.style.width = nextWidth;
      }
    }

    if (!reduceMotion && isSceneVisible) {
      rafId = window.requestAnimationFrame(renderFrame);
    }
  }

  function startSceneLoop() {
    if (!rafId && !reduceMotion && isSceneVisible) {
      lastTime = 0;
      rafId = window.requestAnimationFrame(renderFrame);
    }
  }

  function stopSceneLoop() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  const onPointerDown = (e) => {
    dragging = true;
    lastPtrX = e.clientX;
    lastPtrY = e.clientY;
    canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastPtrX;
    const dy = e.clientY - lastPtrY;
    lastPtrX = e.clientX;
    lastPtrY = e.clientY;
    yaw += dx * 0.008;
    pitch = Math.max(0.28, Math.min(1.05, pitch + dy * 0.006));
    if (reduceMotion) renderFrame(performance.now());
  };
  const onPointerUp = () => { dragging = false; };

  canvas.addEventListener('pointerdown', onPointerDown);
  if (window.addEventListener) {
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('resize', updateCanvasSize, { passive: true });
  }

  let ro = null;
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(updateCanvasSize);
    ro.observe(canvas);
  }

  let io = null;
  if (typeof IntersectionObserver !== 'undefined') {
    io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        isSceneVisible = visible;
        if (visible) startSceneLoop();
        else stopSceneLoop();
      },
      { rootMargin: '150px 0px 150px 0px' }
    );
    io.observe(canvas);
  }

  updateCanvasSize();
  renderFrame(performance.now());
  startSceneLoop();

  return {
    setRoute: (next) => {
      state = { ...state, ...next };
      progress = reduceMotion ? 0.62 : 0;
      renderFrame(performance.now());
    },
    replay: () => {
      progress = 0;
      holdTimer = 0;
      renderFrame(performance.now());
    },
    resetCamera: () => {
      yaw = -0.22;
      pitch = 0.62;
      renderFrame(performance.now());
    },
    destroy: () => {
      stopSceneLoop();
      if (io) io.disconnect();
      if (ro) ro.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      if (window.removeEventListener) {
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('resize', updateCanvasSize);
      }
    }
  };
}
