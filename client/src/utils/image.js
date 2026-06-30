export function optimizeImageUrl(url, { width, height, quality = 60 } = {}) {
  if (!url || typeof url !== 'string') return url;

  try {
    const parsed = new URL(url);

    // Unsplash optimization: request a smaller, compressed, correctly cropped variant.
    // This avoids downloading huge originals on listing pages.
    if (parsed.hostname.endsWith('images.unsplash.com')) {
      parsed.searchParams.set('auto', 'format');
      parsed.searchParams.set('fit', parsed.searchParams.get('fit') || 'crop');

      if (width) parsed.searchParams.set('w', String(width));
      if (height) parsed.searchParams.set('h', String(height));

      // Clamp quality to a reasonable range.
      const q = Math.max(30, Math.min(85, Number(quality) || 60));
      parsed.searchParams.set('q', String(q));

      return parsed.toString();
    }

    return url;
  } catch {
    return url;
  }
}
