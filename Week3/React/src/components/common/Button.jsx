import React from 'react';
import './Button.scss';

const Button = ({
  children,
  onClick,
  type = "button",
  variant = "primary",
  size = "medium",
  icon = null,
  disabled = false,
  className = "",
  ariaLabel
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`btn btn--${variant} btn--${size} ${className}`}
    >
      {icon && <span className="btn__icon">{icon}</span>}
      {children && <span className="btn__label">{children}</span>}
    </button>
  );
};

export default Button;
