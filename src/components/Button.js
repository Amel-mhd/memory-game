import React from 'react';

function Button({ children, onClick, variant = 'secondary', color }) {
  return (
    <button
      className={`btn btn--${variant}`}
      onClick={onClick}
      style={color ? { backgroundColor: color, color: '#fff', border: 'none' } : {}}
    >
      {children}
    </button>
  );
}

export default Button;