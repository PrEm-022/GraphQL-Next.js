import React from 'react';

/**
 * Reusable Button Atom
 */
export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const getButtonClass = () => {
    switch (variant) {
      case 'primary':
        return 'btn btn-primary';
      case 'secondary':
        return 'btn btn-secondary';
      case 'danger':
        return 'btn btn-danger';
      default:
        return 'btn';
    }
  };

  return (
    <button className={`${getButtonClass()} ${className}`} {...props}>
      {children}
    </button>
  );
}
