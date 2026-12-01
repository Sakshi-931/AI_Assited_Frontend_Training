import React from 'react';
import './Avatar.scss';

const Avatar = ({ src, alt = "Avatar", name = "", size = "medium" }) => {
  const getInitials = (fullName) => {
    if (!fullName) return "U";
    const parts = fullName.trim().split(" ");
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return parts[0].slice(0, 2).toUpperCase();
  };

  return (
    <div className={`avatar avatar--${size}`} aria-label={alt}>
      {src ? (
        <img src={src} alt={alt} className="avatar__img" />
      ) : (
        <span className="avatar__initials">{getInitials(name)}</span>
      )}
    </div>
  );
};

export default Avatar;
