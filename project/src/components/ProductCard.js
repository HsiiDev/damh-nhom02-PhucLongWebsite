import { formatVND } from "../utils/format.js";

const CART_ICON =
  '<svg viewBox="0 0 24 24"><path d="M7 18a2 2 0 1 0 2 2 2 2 0 0 0-2-2M1 2v2h2l3.6 7.59-1.35 2.45A2 2 0 0 0 7 17h12v-2H7.42a.25.25 0 0 1-.22-.37L8.1 13h7.45a2 2 0 0 0 1.75-1.03l3.58-6.47A1 1 0 0 0 20 4H5.21l-.94-2zM17 18a2 2 0 1 0 2 2 2 2 0 0 0-2-2"/></svg>';

const PRODUCT_ICONS = {
  "milk-tea": '<svg viewBox="0 0 64 64"><path d="M20 14h24l-3 6v30a6 6 0 0 1-6 6H29a6 6 0 0 1-6-6V20z" fill="#d8c2a0"/><rect x="18" y="10" width="28" height="6" rx="2" fill="#0b5c36"/><path d="M26 24h12M26 30h12M26 36h12" stroke="#8a6a3f" stroke-width="2"/></svg>',
  matcha: '<svg viewBox="0 0 64 64"><path d="M20 14h24l-3 6v30a6 6 0 0 1-6 6H29a6 6 0 0 1-6-6V20z" fill="#8fbf6a"/><rect x="18" y="10" width="28" height="6" rx="2" fill="#0b5c36"/><circle cx="32" cy="24" r="4" fill="#e9f3df"/></svg>',
  "fruit-tea": '<svg viewBox="0 0 64 64"><path d="M20 14h24l-3 6v30a6 6 0 0 1-6 6H29a6 6 0 0 1-6-6V20z" fill="#f3a95c"/><rect x="18" y="10" width="28" height="6" rx="2" fill="#0b5c36"/><circle cx="27" cy="28" r="3" fill="#e05a3c"/><circle cx="37" cy="34" r="3" fill="#e05a3c"/></svg>',
  coffee: '<svg viewBox="0 0 64 64"><path d="M20 14h24l-3 6v30a6 6 0 0 1-6 6H29a6 6 0 0 1-6-6V20z" fill="#6b4a30"/><rect x="18" y="10" width="28" height="6" rx="2" fill="#0b5c36"/></svg>',
};

export function renderProductCard(product) {
  const image = product.image
    ? `<img src="${product.image}" alt="${product.name}" />`
    : PRODUCT_ICONS[product.icon] || "";

  return `
    <article class="product-card">
      <div class="product-card__image">${image}</div>
      ${product.badge ? `<span class="product-card__badge">${product.badge}</span>` : ""}
      <h3 class="product-card__name">${product.name}</h3>
      <p class="product-card__price">${formatVND(product.price)}</p>
      <button class="btn-order" data-id="${product.id}">${CART_ICON}<span>Đặt mua</span></button>
    </article>
  `;
}
