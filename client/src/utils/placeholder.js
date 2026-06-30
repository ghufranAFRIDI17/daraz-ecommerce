function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function makeSvgPlaceholderDataUri({
  text = '?',
  width = 256,
  height = 256,
  background = '#E5E7EB',
  foreground = '#6B7280',
} = {}) {
  const w = Number(width) > 0 ? Number(width) : 256;
  const h = Number(height) > 0 ? Number(height) : 256;
  const safeText = escapeXml(String(text).trim().slice(0, 2) || '?');

  const fontSize = Math.max(14, Math.round(Math.min(w, h) * 0.35));

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="100%" height="100%" fill="${background}"/>
  <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
        font-family="Arial, Helvetica, sans-serif" font-size="${fontSize}" fill="${foreground}">
    ${safeText}
  </text>
</svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
