/**
 * The Rouse app-icon artwork, inlined so the dynamically-generated brand images
 * (favicon, apple touch icon, OpenGraph share image) can rasterize it through
 * `next/og` without depending on a runtime filesystem read. Keep this in sync
 * with `public/rouse-app-icon.svg`.
 */
export const ROUSE_ICON_SVG = `<svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rouse app icon">
  <defs>
    <linearGradient id="tile" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F2AE61"/>
      <stop offset="50%" stop-color="#DD7A52"/>
      <stop offset="100%" stop-color="#5E7A66"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="512" height="512" rx="112" fill="url(#tile)"/>
  <g transform="translate(256,248)">
    <g stroke="#FFFFFF" stroke-width="22" stroke-linecap="round">
      <line x1="0" y1="-120" x2="0" y2="-168"/>
      <line x1="-82" y1="-90" x2="-110" y2="-124"/>
      <line x1="82" y1="-90" x2="110" y2="-124"/>
      <line x1="-122" y1="-28" x2="-164" y2="-44"/>
      <line x1="122" y1="-28" x2="164" y2="-44"/>
    </g>
    <circle cx="0" cy="-14" r="88" fill="#FFFFFF"/>
    <path d="M-130 104 Q0 200 130 104" fill="none" stroke="#FFFFFF" stroke-width="28" stroke-linecap="round"/>
  </g>
</svg>`;

/** Base64 data URI of the icon — drop into an `<img src>` inside `next/og`. */
export const ROUSE_ICON_DATA_URI = `data:image/svg+xml;base64,${Buffer.from(
  ROUSE_ICON_SVG,
).toString("base64")}`;
