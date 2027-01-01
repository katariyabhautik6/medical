import React, { useState } from 'react';
import { DOCTORS } from '../data/pharmacyData';
import { formatInr } from '../utils/compliance.jsx';

export default function ConsultPage({ consultations, onNavigate, onBookConsult }) {
  const [slot, setSlot] = useState('Today 5:00 PM');
  const [note, setNote] = useState('');

  return (
    <>
      <div className="breadcrumb-bar">
        <div className="container breadcrumb-trail">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onNavigate('/home')}>
            Home
          </button>
          <span>/</span>
          <strong>Doctor Consultation</strong>
        </div>
      </div>

      <section className="section page-enter">
        <div className="container" style={{ display: 'grid', gap: '1.5rem' }}>
          <div>
            <h1 className="section-title">Online Doctor Consultation</h1>
            <p className="section-subtitle">
              Consult verified UPMC doctors for medical advice and digital prescriptions.
            </p>
          </div>

          <div className="page-card" style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'end' }}>
            <div style={{ flex: 1, minWidth: '200px' }}>
              <label className="form-label" htmlFor="consultSlotInput">Preferred Slot</label>
              <select
                id="consultSlotInput"
                className="form-control"
                value={slot}
                onChange={(e) => setSlot(e.target.value)}
              >
                <option value="Today 5:00 PM">Today 5:00 PM</option>
                <option value="Today 7:30 PM">Today 7:30 PM</option>
                <option value="Tomorrow 10:30 AM">Tomorrow 10:30 AM</option>
              </select>
            </div>
            <div style={{ flex: 2, minWidth: '220px' }}>
              <label className="form-label" htmlFor="consultReasonInput">Symptom / Concern (Optional)</label>
              <input
                type="text"
                id="consultReasonInput"
                className="form-control"
                placeholder="e.g. Fever since 2 days, routine BP check"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>
          </div>

          {consultations && consultations.length > 0 && (
            <div className="page-card">
              <h2 style={{ margin: '0 0 0.75rem', fontSize: '1rem' }}>
                Your Upcoming Video Consultations ({consultations.length})
              </h2>
              <div style={{ display: 'grid', gap: '0.5rem' }}>
                {consultations.map((c) => (
                  <div
                    key={c.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '0.5rem',
                      padding: '0.6rem',
                      border: '1px solid var(--color-border)',
                      borderRadius: '8px',
                      fontSize: '0.82rem'
                    }}
                  >
                    <div>
                      <strong>{c.doctorName}</strong> · {c.slot}{' '}
                      {c.note && `· Reason: ${c.note}`}
                    </div>
                    <span className="badge badge-otc">Confirmed</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="product-grid-4">
            {DOCTORS.map((d) => (
              <div key={d.id} className="page-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <span className="badge badge-rx-h" style={{ alignSelf: 'flex-start' }}>
                  Registered Medical Practitioner
                </span>
                <h2 style={{ margin: 0, fontSize: '1.08rem' }}>{d.name}</h2>
                <div style={{ fontSize: '0.84rem', color: 'var(--color-text-secondary)' }}>{d.spec}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                  Reg. No: <strong>{d.reg}</strong> · {d.exp} exp
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: 'auto',
                    paddingTop: '0.65rem',
                    borderTop: '1px dashed var(--color-border)'
                  }}
                >
                  <strong style={{ fontSize: '1.05rem' }}>{formatInr(d.fee)}</strong>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onBookConsult(d, slot, note.trim())}
                  >
                    Book Video Consult
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
