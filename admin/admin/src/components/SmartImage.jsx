import React, { useEffect, useMemo, useState } from 'react';

function buildFallbackDataUri() {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">
      <rect width="96" height="96" rx="8" ry="8" fill="#F3F4F6"/>
      <path d="M28 60l10-12 10 12 8-10 12 16H28z" fill="#D1D5DB"/>
      <circle cx="40" cy="38" r="6" fill="#D1D5DB"/>
      <text x="48" y="84" font-size="10" text-anchor="middle" fill="#9CA3AF" font-family="Arial, sans-serif">No Image</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export default function SmartImage({ src, alt = '', className = '' }) {
  const fallback = useMemo(() => buildFallbackDataUri(), []);
  const [imgSrc, setImgSrc] = useState(src || fallback);

  useEffect(() => {
    setImgSrc(src || fallback);
  }, [src, fallback]);

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => {
        if (imgSrc !== fallback) setImgSrc(fallback);
      }}
    />
  );
}
