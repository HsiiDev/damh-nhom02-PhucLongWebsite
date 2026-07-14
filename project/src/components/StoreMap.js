export function renderStoreMap() {
  return `
    <div class="store-map">
      <svg viewBox="0 0 600 560" class="store-map__svg" aria-hidden="true">
        <rect width="600" height="560" fill="#eef1e9"/>
        <path d="M0 90 H600 M0 190 H600 M0 300 H600 M0 410 H600 M0 500 H600" stroke="#dfe3d6" stroke-width="6"/>
        <path d="M90 0 V560 M230 0 V560 M370 0 V560 M500 0 V560" stroke="#dfe3d6" stroke-width="6"/>
        <path d="M0 250 C150 220,300 260,600 230" stroke="#bcd8ea" stroke-width="18" fill="none"/>
        <circle cx="300" cy="290" r="70" fill="#dcd6ea" opacity="0.6"/>
      </svg>
      <div class="store-map__pin">
        <svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7m0 9.5A2.5 2.5 0 1 1 14.5 9 2.5 2.5 0 0 1 12 11.5"/></svg>
      </div>
    </div>
  `;
}
