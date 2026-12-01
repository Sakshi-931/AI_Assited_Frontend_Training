import React from 'react';
import './Card.scss';

const Card = ({
  children,
  title,
  subtitle,
  headerAction,
  className = "",
  padded = true
}) => {
  return (
    <div className={`card ${padded ? 'card--padded' : ''} ${className}`}>
      {(title || subtitle || headerAction) && (
        <div className="card__header">
          <div className="card__header-text">
            {title && <h3 className="card__title">{title}</h3>}
            {subtitle && <p className="card__subtitle">{subtitle}</p>}
          </div>
          {headerAction && <div className="card__header-action">{headerAction}</div>}
        </div>
      )}
      <div className="card__body">{children}</div>
    </div>
  );
};

export default Card;
