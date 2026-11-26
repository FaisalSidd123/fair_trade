/**
 * Responsive image helpers. Unsplash URLs get resized + served as WebP/AVIF
 * via `auto=format`. Any other URL (your own CDN, /public files) is used as is.
 */
const WIDTHS = [480, 800, 1200, 1600, 2000]

const isUnsplash = (src) => typeof src === 'string' && src.includes('images.unsplash.com')

export function imgUrl(src, width = 1200) {
  if (!isUnsplash(src)) return src
  return `${src}?auto=format&fit=crop&w=${width}&q=72`
}

export function imgSrcSet(src) {
  if (!isUnsplash(src)) return undefined
  return WIDTHS.map((w) => `${imgUrl(src, w)} ${w}w`).join(', ')
}
