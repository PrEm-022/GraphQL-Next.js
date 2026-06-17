import React from 'react';

/**
 * Reusable Input Atom
 */
export default function Input({ label, error, ...props }) {
  return (
    <div className="form-group">
      {label && <label className="form-label">{label}</label>}
      <input className="form-input" {...props} />
      {error && <p className="error-text">{error}</p>}
    </div>
  );
}
