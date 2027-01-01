const KEY = 'arogyaplus_up_pharmacy_v1';

export const DEFAULT_STATE = {
  theme: 'light',
  hubId: 'lko',
  activeLocation: {
    query: 'Gomti Nagar, Lucknow 226010',
    label: 'Lucknow · 226010',
    city: 'Lucknow',
    area: 'Gomti Nagar',
    pincode: '226010',
    state: 'Uttar Pradesh',
    serviceable: true
  },
  cart: [],
  savedForLater: [],
  wishlist: [],
  bookedLabs: [],
  consultations: [],
  appliedCoupon: '',
  activeRxId: null,
  prescriptions: [
    {
      id: 'rx-101',
      patientName: 'Aarav Shukla',
      doctorName: 'Dr. R. K. Saxena (MD Medicine)',
      rmpRegNo: 'UPMC-64820',
      rxDate: '2026-12-30',
      fileName: 'dr_saxena_prescription.png',
      previewDataUrl: null,
      status: 'Verified by UPPC Pharmacist',
      usedInOrderId: null,
      createdAt: '2026-12-30T10:15:00Z'
    }
  ],
  user: {
    isSignedIn: true,
    name: 'Aarav Shukla',
    email: 'aarav.shukla@example.in',
    phone: '+91 98390 11224',
    age: 34,
    bloodGroup: 'B+'
  },
  addresses: [
    {
      id: 'addr-lko-1',
      label: 'Home — Gomti Nagar',
      fullName: 'Aarav Shukla',
      phone: '9839011224',
      line1: 'B-2/148, Vishal Khand, Gomti Nagar',
      city: 'Lucknow',
      state: 'Uttar Pradesh',
      pincode: '226010'
    }
  ],
  selectedAddressId: 'addr-lko-1',
  orders: [
    {
      id: 'ORD-UP-2026-8841',
      createdAt: '2026-12-28T16:40:00+05:30',
      hubCity: 'Lucknow',
      form20: 'UP-LKO-20/2024-11842',
      pharmacistName: 'Rajesh Kumar Verma (UP-PH-48291)',
      items: [
        { id: 'med-telma-40', name: 'Telma 40 Tablet', qty: 2, price: 186, schedule: 'H', coldChain: false },
        { id: 'med-dolo-650', name: 'Dolo-650 Tablet', qty: 1, price: 30, schedule: 'OTC', coldChain: false }
      ],
      subtotal: 402,
      discount: 0,
      deliveryFee: 0,
      total: 402,
      paymentMethod: 'UPI (Verified)',
      rxId: 'rx-101',
      h1RegisterRef: null,
      status: 'Delivered',
      addressSummary: 'B-2/148, Vishal Khand, Gomti Nagar, Lucknow — 226010, UP'
    }
  ]
};

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

export function loadState() {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return clone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return clone(DEFAULT_STATE);
    return {
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      hubId: typeof parsed.hubId === 'string' ? parsed.hubId : DEFAULT_STATE.hubId,
      activeLocation: parsed.activeLocation && typeof parsed.activeLocation === 'object' ? parsed.activeLocation : clone(DEFAULT_STATE.activeLocation),
      cart: Array.isArray(parsed.cart) ? parsed.cart : [],
      savedForLater: Array.isArray(parsed.savedForLater) ? parsed.savedForLater : [],
      wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
      bookedLabs: Array.isArray(parsed.bookedLabs) ? parsed.bookedLabs : [],
      consultations: Array.isArray(parsed.consultations) ? parsed.consultations : [],
      appliedCoupon: typeof parsed.appliedCoupon === 'string' ? parsed.appliedCoupon : '',
      activeRxId: typeof parsed.activeRxId === 'string' ? parsed.activeRxId : null,
      prescriptions: Array.isArray(parsed.prescriptions) ? parsed.prescriptions : clone(DEFAULT_STATE.prescriptions),
      user: parsed.user && typeof parsed.user === 'object' ? parsed.user : clone(DEFAULT_STATE.user),
      addresses: Array.isArray(parsed.addresses) && parsed.addresses.length ? parsed.addresses : clone(DEFAULT_STATE.addresses),
      selectedAddressId: typeof parsed.selectedAddressId === 'string' ? parsed.selectedAddressId : DEFAULT_STATE.selectedAddressId,
      orders: Array.isArray(parsed.orders) ? parsed.orders : clone(DEFAULT_STATE.orders)
    };
  } catch {
    return clone(DEFAULT_STATE);
  }
}

export function saveState(state) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}
