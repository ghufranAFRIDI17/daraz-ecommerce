import React, { useMemo, useState } from 'react';
import { optimizeImageUrl } from '../utils/image';
import { makeSvgPlaceholderDataUri } from '../utils/placeholder';

const getInitials = (alt) => {
  const value = String(alt || '').trim();
  if (!value) return '?';
  return value
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join('');
};

const SmartImage = ({
  src,
  alt = '',
  className,
  fallbackSrc,
  placeholderText,
  width,
  height,
  optimize,
  loading,
  decoding,
  fetchPriority,
  ...rest
}) => {
  const [mainFailed, setMainFailed] = useState(false);
  const [fallbackFailed, setFallbackFailed] = useState(false);

  const placeholder = useMemo(() => {
    const text = placeholderText || getInitials(alt);
    return makeSvgPlaceholderDataUri({ text, width: width || 256, height: height || 256 });
  }, [alt, height, placeholderText, width]);

  const mainSrc = useMemo(() => {
    if (!src) return '';
    return optimize ? optimizeImageUrl(src, optimize) : src;
  }, [optimize, src]);

  const computedFallbackSrc = useMemo(() => {
    if (!fallbackSrc) return '';
    return optimize ? optimizeImageUrl(fallbackSrc, optimize) : fallbackSrc;
  }, [fallbackSrc, optimize]);

  let effectiveSrc = placeholder;
  if (mainSrc && !mainFailed) {
    effectiveSrc = mainSrc;
  } else if (computedFallbackSrc && !fallbackFailed) {
    effectiveSrc = computedFallbackSrc;
  }

  const handleError = () => {
    if (mainSrc && !mainFailed) {
      setMainFailed(true);
      return;
    }
    if (computedFallbackSrc && !fallbackFailed) {
      setFallbackFailed(true);
    }
  };

  return (
    <img
      src={effectiveSrc}
      alt={alt}
      className={className}
      onError={handleError}
      loading={loading || 'lazy'}
      decoding={decoding || 'async'}
      fetchPriority={fetchPriority}
      width={width}
      height={height}
      {...rest}
    />
  );
};

export default SmartImage;
