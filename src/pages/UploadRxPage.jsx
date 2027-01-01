import React, { useState } from 'react';

export default function UploadRxPage({ appState, onNavigate, onAttached }) {
  const [patientName, setPatientName] = useState(appState.user.name || '');
  const [doctorName, setDoctorName] = useState('');
  const [rmpRegNo, setRmpRegNo] = useState('');
  const [rxDate, setRxDate] = useState('2027-01-01');
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewDataUrl, setPreviewDataUrl] = useState(null);
  const [pdfName, setPdfName] = useState('');
  const [formErr, setFormErr] = useState('');

  function handleFileChange(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setFormErr('File exceeds 5 MB limit.');
      e.target.value = '';
      setSelectedFile(null);
      return;
    }
    setFormErr('');
    setSelectedFile(file);
    if (file.type.startsWith('image/')) {
      setPdfName('');
      const reader = new FileReader();
      reader.onload = (ev) => setPreviewDataUrl(ev.target.result);
      reader.readAsDataURL(file);
    } else {
      setPreviewDataUrl(null);
      setPdfName(file.name);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!patientName.trim() || !doctorName.trim() || !rmpRegNo.trim() || !rxDate || !selectedFile) {
      setFormErr('Please complete all fields and attach a file.');
      return;
    }
    const newRx = {
      id: 'rx-' + Date.now(),
      patientName: patientName.trim(),
      doctorName: doctorName.trim(),
      rmpRegNo: rmpRegNo.trim(),
      rxDate,
      fileName: selectedFile.name,
      previewDataUrl,
      status: 'Queued for UPPC Pharmacist Review',
      usedInOrderId: null,
      createdAt: new Date().toISOString()
    };
    onAttached(newRx.id, newRx);
  }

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
            <strong>Upload Prescription (Rx)</strong>
          </div>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('/cart')}>
            Go to Cart
          </button>
        </div>
      </div>

      <section className="section page-enter">
        <div
          className="container"
          style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', alignItems: 'start' }}
        >
          <div className="page-card">
            <h1 style={{ margin: '0 0 0.35rem', fontSize: '1.25rem' }}>Upload Prescription (Rx)</h1>
            <p style={{ margin: '0 0 1rem', fontSize: '0.82rem', color: 'var(--color-text-secondary)' }}>
              Upload a clear photo or PDF of your doctor's prescription.
            </p>
            <form onSubmit={handleSubmit}>
              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="rxPatientName">Patient Name *</label>
                  <input
                    type="text"
                    id="rxPatientName"
                    className="form-control"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="rxDoctorName">Doctor Name (RMP) *</label>
                  <input
                    type="text"
                    id="rxDoctorName"
                    className="form-control"
                    required
                    placeholder="Dr. Anjali Verma (MD)"
                    value={doctorName}
                    onChange={(e) => setDoctorName(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="rxRmpNo">RMP / UPMC Reg. No *</label>
                  <input
                    type="text"
                    id="rxRmpNo"
                    className="form-control"
                    required
                    placeholder="UPMC-71420"
                    value={rmpRegNo}
                    onChange={(e) => setRmpRegNo(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="rxDate">Prescription Date *</label>
                  <input
                    type="date"
                    id="rxDate"
                    className="form-control"
                    required
                    value={rxDate}
                    onChange={(e) => setRxDate(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="rxFileInput">
                  Prescription Image / PDF (max 5 MB) *
                </label>
                <input
                  type="file"
                  id="rxFileInput"
                  className="form-control"
                  accept="image/*,.pdf"
                  required
                  onChange={handleFileChange}
                />
                <div style={{ marginTop: '0.65rem' }}>
                  {previewDataUrl && (
                    <img
                      src={previewDataUrl}
                      alt="Prescription preview"
                      style={{ maxHeight: '170px', borderRadius: '8px', border: '1px solid var(--color-border)' }}
                    />
                  )}
                  {pdfName && <div className="badge badge-rx-h">PDF Selected: {pdfName}</div>}
                </div>
              </div>

              <label className="filter-check" style={{ marginBottom: '1rem', fontSize: '0.78rem' }}>
                <input type="checkbox" required />
                <span>
                  I confirm this is a genuine RMP prescription and consent to DPDPA-protected UPPC Pharmacist verification.
                </span>
              </label>

              {formErr && <div className="form-error" style={{ marginBottom: '0.5rem' }}>{formErr}</div>}
              <button type="submit" className="btn btn-accent btn-block btn-lg">
                Upload &amp; Attach to Cart
              </button>
            </form>
          </div>

          <div className="page-card">
            <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.1rem' }}>Saved Prescriptions Vault</h2>
            <div style={{ display: 'grid', gap: '0.65rem' }}>
              {appState.prescriptions.length === 0 ? (
                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                  No saved prescriptions yet.
                </p>
              ) : (
                appState.prescriptions.map((rx) => {
                  const isSelected = appState.activeRxId === rx.id;
                  return (
                    <div
                      key={rx.id}
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.75rem',
                        padding: '0.85rem',
                        border: `1.5px solid ${isSelected ? 'var(--color-accent)' : 'var(--color-border)'}`,
                        background: isSelected ? 'var(--color-accent-light)' : 'var(--color-surface)',
                        borderRadius: '10px'
                      }}
                    >
                      <div>
                        <strong style={{ fontSize: '0.88rem' }}>
                          {rx.patientName} — {rx.doctorName}
                        </strong>
                        <div style={{ fontSize: '0.76rem', color: 'var(--color-text-secondary)' }}>
                          RMP Reg: {rx.rmpRegNo} · Date: {rx.rxDate} · File: {rx.fileName}
                        </div>
                        <span className="badge badge-otc" style={{ marginTop: '0.3rem' }}>{rx.status}</span>
                      </div>
                      <button
                        type="button"
                        className={`btn ${isSelected ? 'btn-accent' : 'btn-outline'} btn-sm`}
                        onClick={() => onAttached(rx.id)}
                      >
                        {isSelected ? '✓ Attached to Cart' : 'Attach to Cart'}
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
