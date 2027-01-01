import React from 'react';
import { LAB_PACKAGES } from '../data/pharmacyData';

export function formatInr(amount) {
  return (
    '₹' +
    Number(amount || 0).toLocaleString('en-IN', {
      minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2
    })
  );
}

export function ScheduleBadge({ schedule, style }) {
  switch (schedule) {
    case 'H1':
      return (
        <span
          className="badge badge-rx-h1"
          title="Schedule H1: Strict Rx + 3-Year Register"
          style={style}
        >
          Rx · Schedule H1
        </span>
      );
    case 'H':
      return (
        <span
          className="badge badge-rx-h"
          title="Schedule H: Valid RMP Prescription Required"
          style={style}
        >
          Rx · Schedule H
        </span>
      );
    case 'X':
      return (
        <span
          className="badge badge-rx-x"
          title="Schedule X: Not Available Online"
          style={style}
        >
          Schedule X · Restricted
        </span>
      );
    default:
      return (
        <span
          className="badge badge-otc"
          title="Over-The-Counter / Wellness"
          style={style}
        >
          OTC
        </span>
      );
  }
}

export function DeterministicQrSvg({ seedText, size = 96 }) {
  const dim = 21;
  const cell = Math.floor(size / dim);
  const total = cell * dim;
  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  function isFinder(r, c) {
    const topLeft = r < 7 && c < 7;
    const topRight = r < 7 && c >= dim - 7;
    const bottomLeft = r >= dim - 7 && c < 7;
    if (!topLeft && !topRight && !bottomLeft) return null;
    const lr = r >= dim - 7 ? r - (dim - 7) : r;
    const lc = c >= dim - 7 ? c - (dim - 7) : c;
    if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
    if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
    return false;
  }

  const rects = [];
  for (let r = 0; r < dim; r++) {
    for (let c = 0; c < dim; c++) {
      const finder = isFinder(r, c);
      let filled = false;
      if (finder !== null) {
        filled = finder;
      } else {
        const val = Math.abs(Math.imul(hash ^ (r * 31 + c * 17), 2654435761));
        filled = val % 11 < 5;
      }
      if (filled) {
        rects.push(
          <rect
            key={`${r}-${c}`}
            x={c * cell}
            y={r * cell}
            width={cell}
            height={cell}
            fill="#004254"
          />
        );
      }
    }
  }

  return (
    <svg
      width={total}
      height={total}
      viewBox={`0 0 ${total} ${total}`}
      role="img"
      aria-label="UP FSDA Verification QR Code"
      style={{
        background: '#fff',
        padding: '4px',
        borderRadius: '6px',
        border: '1px solid #d5e2ea'
      }}
    >
      {rects}
    </svg>
  );
}

export function analyzeCartCompliance(cart, products, activeRx) {
  let requiresRx = false;
  let hasScheduleH1 = false;
  let hasColdChain = false;
  const rxItems = [];
  const h1Items = [];

  cart.forEach((item) => {
    const prod = products.find((p) => p.id === item.id);
    if (!prod) return;
    if (prod.schedule === 'H' || prod.schedule === 'H1') {
      requiresRx = true;
      rxItems.push(prod.name);
    }
    if (prod.schedule === 'H1') {
      hasScheduleH1 = true;
      h1Items.push(prod.name);
    }
    if (prod.coldChain) {
      hasColdChain = true;
    }
  });

  return {
    requiresRx,
    hasScheduleH1,
    hasColdChain,
    rxItems,
    h1Items,
    isRxAttached: !requiresRx || Boolean(activeRx)
  };
}

export function findCatalogItem(id, products, labPackages = LAB_PACKAGES) {
  const prod = products.find((p) => p.id === id);
  if (prod) return { ...prod, itemType: 'product' };
  const lab = (labPackages || []).find((l) => l.id === id);
  if (lab) {
    return {
      id: lab.id,
      name: lab.name,
      brand: lab.labPartner,
      packSize: lab.reportTime,
      schedule: 'OTC',
      coldChain: false,
      mrp: lab.mrp,
      price: lab.price,
      image: lab.image,
      fallbackImage: lab.image,
      itemType: 'lab'
    };
  }
  return null;
}

export function computeCartTotals(state, products, labPackages = LAB_PACKAGES) {
  let mrpTotal = 0;
  let subtotal = 0;
  let hasColdChain = false;

  const detailedItems = state.cart
    .map((item) => {
      const itemObj = findCatalogItem(item.id, products, labPackages);
      if (!itemObj) return null;
      mrpTotal += itemObj.mrp * item.qty;
      subtotal += itemObj.price * item.qty;
      if (itemObj.coldChain) hasColdChain = true;
      return { ...itemObj, qty: item.qty, metaSlot: item.metaSlot || '' };
    })
    .filter(Boolean);

  const code = (state.appliedCoupon || '').toUpperCase();
  let promoDiscount = 0;
  if (code === 'CARE15' && subtotal >= 299) {
    promoDiscount = Math.min(250, Math.round(subtotal * 0.15));
  } else if (code === 'UPCARE10') {
    promoDiscount = Math.min(200, Math.round(subtotal * 0.1));
  } else if (code === 'CHRONIC15' && subtotal >= 500) {
    promoDiscount = Math.min(350, Math.round(subtotal * 0.15));
  }

  const baseDelivery = subtotal === 0 || subtotal >= 499 || code === 'FREEDEL' ? 0 : 39;
  const coldChainFee = hasColdChain && subtotal < 799 ? 35 : 0;
  const deliveryFee = baseDelivery + coldChainFee;
  const grandTotal = Math.max(0, subtotal - promoDiscount + deliveryFee);

  return {
    detailedItems,
    mrpTotal,
    subtotal,
    promoDiscount,
    baseDelivery,
    coldChainFee,
    deliveryFee,
    grandTotal,
    totalSavings: Math.max(0, mrpTotal - subtotal + promoDiscount)
  };
}

export function isValidUpPincode(pin) {
  return /^2[0-8]\d{4}$/.test(String(pin || '').trim());
}
