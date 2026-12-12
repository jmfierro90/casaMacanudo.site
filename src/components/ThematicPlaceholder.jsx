import React from 'react';

export default function ThematicPlaceholder({ icon, title, children, className = '', onClose }) {
  return (
    <div className={`thematic-placeholder ${className}`.trim()} role="status">
      {onClose && (
        <button className="placeholder-close" type="button" onClick={onClose} aria-label="Cerrar">
          ×
        </button>
      )}
      <span className="placeholder-icon" aria-hidden="true">{icon}</span>
      <h2>{title}</h2>
      <p>{children}</p>
    </div>
  );
}
