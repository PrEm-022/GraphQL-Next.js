import React from 'react';

/**
 * Reusable Textarea Atom
 */
export default function Textarea({ label, error, ...props }) {
  return (
    <div className="form-group">
      {label && <label className="form-label">{label}</label>}
      <textarea className="form-textarea" {...props} />
      {error && <p className="error-text">{error}</p>}
    </div>
  );
}
