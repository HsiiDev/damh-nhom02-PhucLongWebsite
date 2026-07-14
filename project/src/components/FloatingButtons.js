import { addItem, getCount, subscribe } from "../context/cartStore.js";
import { qs } from "../lib/dom.js";

const CART_ICON =
  '<svg viewBox="0 0 24 24"><path d="M7 18a2 2 0 1 0 2 2 2 2 0 0 0-2-2M1 2v2h2l3.6 7.59-1.35 2.45A2 2 0 0 0 7 17h12v-2H7.42a.25.25 0 0 1-.22-.37L8.1 13h7.45a2 2 0 0 0 1.75-1.03l3.58-6.47A1 1 0 0 0 20 4H5.21l-.94-2zM17 18a2 2 0 1 0 2 2 2 2 0 0 0-2-2"/></svg>';

export function mountFloatingButtons(container) {
  container.innerHTML = `
    <div class="floating">
      <button class="floating__cart" aria-label="Giỏ hàng">
        ${CART_ICON}
        <span class="floating__badge" id="cartCount">${getCount()}</span>
      </button>
      <a class="floating__zalo" href="#" aria-label="Zalo">Zalo</a>
    </div>
  `;

  const cartBtn = qs(".floating__cart", container);
  const cartCountEl = qs("#cartCount", container);

  subscribe((count) => {
    cartCountEl.textContent = count;
    cartBtn.classList.remove("bump");
    void cartBtn.offsetWidth;
    cartBtn.classList.add("bump");
  });
}

export function orderProduct() {
  addItem();
}
