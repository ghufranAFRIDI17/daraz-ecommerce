export const DEFAULT_STICKY_OFFSET = 140;

export const scrollToElementWithOffset = (el, options = {}) => {
  if (!el) return false;

  const {
    offset = DEFAULT_STICKY_OFFSET,
    behavior = 'smooth',
    block = 'start',
  } = options;

  // Use manual offset scrolling rather than scrollIntoView to prevent the sticky navbar covering the section.
  const rect = el.getBoundingClientRect();
  const absoluteTop = rect.top + window.pageYOffset;
  const top = Math.max(0, absoluteTop - offset);

  window.scrollTo({ top, behavior });

  // If a caller explicitly wants native scrollIntoView behavior, they can bypass this helper.
  return true;
};

export const scrollToHashWithOffset = (hash, options = {}) => {
  if (!hash || hash === '#') return false;
  const el = document.querySelector(hash);
  if (!el) return false;
  return scrollToElementWithOffset(el, options);
};
