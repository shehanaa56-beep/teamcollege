import React from 'react';

const GlassButton = ({ children, onClick, variant = 'primary', disabled = false, style = {} }) => {
  const baseStyle = {
    ...style,
    background: variant === 'secondary' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.2)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    color: '#fff',
    padding: '0.75rem 1.5rem',
    borderRadius: '10px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontWeight: 'bold',
    transition: 'all 0.3s ease',
    opacity: disabled ? 0.6 : 1,
  };

  return (
    <button
      className="glass-button"
      onClick={onClick}
      disabled={disabled}
      style={baseStyle}
    >
      {children}
    </button>
  );
};

export default GlassButton;
