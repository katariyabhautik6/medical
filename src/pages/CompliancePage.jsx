import React from 'react';
import { DeterministicQrSvg } from '../utils/compliance.jsx';

export default function CompliancePage({ hub, onNavigate }) {
  return (
    <>
      <div className="breadcrumb-bar">
        <div
          className="container"
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}
        >
          <div className="breadcrumb-trail">
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => onNavigate('/home')}>
              Home
            </button>
            <span>/</span>
            <strong>UP FSDA Licence &amp; Pharmacist Verification</strong>
          </div>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('/locations')}>
            Switch UP Hub
          </button>
        </div>
      </div>

      <section className="section page-enter">
        <div className="container" style={{ display: 'grid', gap: '1.5rem' }}>
          <div
            className="page-card"
            style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.25rem', justifyContent: 'space-between' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <img
                src="/assets/images/pharmacist-up.jpg"
                alt={hub.pharmacistName}
                style={{ width: '88px', height: '88px', borderRadius: '12px', objectFit: 'cover', border: '2px solid var(--color-accent)' }}
              />
              <div>
                <span className="badge badge-otc" style={{ marginBottom: '0.35rem' }}>
                  UPPC Verified On-Duty Pharmacist
                </span>
                <h1 style={{ margin: 0, fontSize: '1.35rem' }}>
                  {hub.pharmacistName} ({hub.pharmacistQual})
                </h1>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                  UP Pharmacy Council Reg. No: <strong>{hub.uppcRegNo}</strong>
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                  Direct personal supervision during all dispensing hours (Rule 65, D&amp;C Rules 1945)
                </div>
              </div>
            </div>
            <div>
              <DeterministicQrSvg seedText={`${hub.form20}|${hub.form21}|${hub.uppcRegNo}`} size={132} />
            </div>
          </div>

          <div className="page-card">
            <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.15rem' }}>
              UP FSDA Dispensary Particulars — {hub.city} Hub
            </h2>
            <table className="specs-table">
              <tbody>
                <tr><th>Licensed Entity</th><td>{hub.licenseHolder}</td></tr>
                <tr><th>Premises Address</th><td>{hub.address}</td></tr>
                <tr><th>Form 20 Drug Licence</th><td><strong>{hub.form20}</strong> (Retail General Drugs)</td></tr>
                <tr><th>Form 21 Drug Licence</th><td><strong>{hub.form21}</strong> (Schedule C &amp; C(1) Biologicals / Cold-Chain)</td></tr>
                <tr><th>Cold-Chain Telemetry</th><td>{hub.fridgeTemp}</td></tr>
                <tr><th>Weekly Stock Log</th><td>{hub.stockUpdated}</td></tr>
              </tbody>
            </table>
          </div>

          <div className="schedule-pills-row" style={{ marginTop: 0 }}>
            <div className="page-card">
              <span className="badge badge-rx-h" style={{ marginBottom: '0.5rem' }}>Schedule H</span>
              <h3 style={{ margin: '0 0 0.35rem', fontSize: '0.95rem' }}>Valid RMP Prescription Required</h3>
              <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--color-text-secondary)' }}>
                Retail sale permitted strictly against a valid signed/digital prescription from a Registered Medical Practitioner (RMP).
                Online questionnaires cannot replace a doctor's prescription.
              </p>
            </div>
            <div className="page-card">
              <span className="badge badge-rx-h1" style={{ marginBottom: '0.5rem' }}>Schedule H1</span>
              <h3 style={{ margin: '0 0 0.35rem', fontSize: '0.95rem' }}>3-Year Register &amp; Single Dispense</h3>
              <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--color-text-secondary)' }}>
                Logged in a dedicated 3-year Schedule H1 register (prescriber, patient, drug, quantity). Single dispensation per verified Rx.
              </p>
            </div>
            <div className="page-card">
              <span className="badge badge-rx-x" style={{ marginBottom: '0.5rem' }}>Schedule X</span>
              <h3 style={{ margin: '0 0 0.35rem', fontSize: '0.95rem' }}>Not Available Online (Form 20F)</h3>
              <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--color-text-secondary)' }}>
                Narcotic and Schedule X psychotropic substances are strictly blocked from online checkout and require physical duplicate Rx at Form 20F counters.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
