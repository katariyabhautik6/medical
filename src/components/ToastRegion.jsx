import React from 'react';

export default function ToastRegion({ toasts }) {
  return (
    <div className="toast-region" id="toastRegion" aria-live="polite" aria-atomic="true">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`toast${t.type ? ` is-${t.type}` : ''}${t.fading ? ' is-fading' : ''}`}
          style={
            t.fading
              ? { opacity: 0, transform: 'translateY(-6px)', transition: 'opacity 180ms ease, transform 180ms ease' }
              : undefined
          }
        >
          {t.type === 'error' ? (
            <svg className="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="m15 9-6 6" />
              <path d="m9 9 6 6" />
            </svg>
          ) : t.type === 'warning' ? (
            <svg className="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v5" />
              <path d="M12 16h.01" />
            </svg>
          ) : (
            <svg className="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          )}
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  );
}
